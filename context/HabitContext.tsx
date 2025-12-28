import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { ACHIEVEMENTS } from '../constants/Achievements';
import { calculateLevel, checkChallengeCompletion, getDailyChallenge, XP_REWARDS } from '../constants/Gamification';
import * as Notifications from '../utils/NotificationUtils';

// Types
export interface Habit {
    id: string;
    name: string;
    description?: string;
    startDate: string; // ISO Date string
    history: Record<string, boolean>; // 'YYYY-MM-DD': true/false
    color: string;
    icon: string; // Ionicons name
    reminderTime: string | null; // "HH:mm"
    achievements?: string[]; // Array of achievement IDs
    isCustom?: boolean; // True for user-created habits, false for template habits
    category?: string; // Category for template habits
}

export interface GamificationData {
    xp: number;
    level: number;
    completedChallenges: Record<string, boolean>; // 'YYYY-MM-DD_challengeId': true/false
    unlockedThemes: string[]; // Theme IDs unlocked by watching ads
}

interface HabitContextType {
    habits: Habit[];
    gamification: GamificationData;
    isLoading: boolean;
    addHabit: (name: string, description: string, color: string, icon: string, reminderTime: string | null, isCustom?: boolean, category?: string) => Promise<string>;
    updateHabit: (habitId: string, updates: Partial<Pick<Habit, 'name' | 'description' | 'color' | 'icon' | 'reminderTime'>>) => Promise<void>;
    checkInHabit: (habitId: string) => Promise<{ achievements: string[]; xpGained: number; leveledUp: boolean }>;
    deleteHabit: (habitId: string | string[]) => Promise<void>;
    getStreak: (habitId: string) => number;
    getBestStreak: (habitId: string) => number;
    getCompletionRate: (habitId: string) => number;
    getHabit: (habitId: string) => Habit | undefined;
    unlockThemeByAd: (themeId: string) => Promise<void>;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

const STORAGE_KEY = '@one_habit_21_multidata_v2';
const GAMIFICATION_KEY = '@one_habit_21_gamification';

export const HabitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [habits, setHabits] = useState<Habit[]>([]);
    const [gamification, setGamification] = useState<GamificationData>({ xp: 0, level: 1, completedChallenges: {}, unlockedThemes: [] });
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        try {
            const [habitsJson, gamificationJson] = await Promise.all([
                AsyncStorage.getItem(STORAGE_KEY),
                AsyncStorage.getItem(GAMIFICATION_KEY),
            ]);
            
            if (habitsJson != null) {
                setHabits(JSON.parse(habitsJson));
            }
            
            if (gamificationJson != null) {
                const loadedGamification = JSON.parse(gamificationJson);
                // Backward compatibility: ensure unlockedThemes exists
                setGamification({
                    ...loadedGamification,
                    unlockedThemes: loadedGamification.unlockedThemes || []
                });
            }
        } catch (e) {
            console.error("Failed to load data", e);
        } finally {
            setIsLoading(false);
        }
    };

    const saveHabits = async (newHabits: Habit[]) => {
        try {
            const jsonValue = JSON.stringify(newHabits);
            await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
            setHabits(newHabits);
        } catch (e) {
            console.error("Failed to save habits", e);
        }
    };

    const saveGamification = async (newGamification: GamificationData) => {
        try {
            const jsonValue = JSON.stringify(newGamification);
            await AsyncStorage.setItem(GAMIFICATION_KEY, jsonValue);
            setGamification(newGamification);
        } catch (e) {
            console.error("Failed to save gamification", e);
        }
    };

    const addHabit = async (name: string, description: string, color: string, icon: string, reminderTime: string | null, isCustom: boolean = false, category?: string): Promise<string> => {
        const newHabit: Habit = {
            id: Date.now().toString(),
            name,
            description: description || "Build consistency.",
            startDate: new Date().toISOString(),
            history: {},
            color,
            icon: icon || 'star',
            reminderTime,
            isCustom,
            category: isCustom ? 'Custom' : category,
        };
        const updatedHabits = [...habits, newHabit];
        await saveHabits(updatedHabits);

        // Award XP for first habit
        if (habits.length === 0) {
            const newXp = gamification.xp + XP_REWARDS.FIRST_HABIT;
            const newLevel = calculateLevel(newXp);
            await saveGamification({
                ...gamification,
                xp: newXp,
                level: newLevel,
            });
        }

        // Schedule notifications
        if (reminderTime) {
            await Notifications.scheduleDailyReminder(newHabit.id, newHabit.name, reminderTime);
        }
        await Notifications.scheduleStreakWarning(newHabit.id, newHabit.name);

        return newHabit.id;
    };

    const updateHabit = async (habitId: string, updates: Partial<Pick<Habit, 'name' | 'description' | 'color' | 'icon' | 'reminderTime'>>) => {
        const updatedHabits = habits.map(h => {
            if (h.id === habitId) {
                return { ...h, ...updates };
            }
            return h;
        });
        await saveHabits(updatedHabits);

        // Update notifications if name or reminderTime changed
        const habit = updatedHabits.find(h => h.id === habitId);
        if (habit) {
            if (habit.reminderTime) {
                await Notifications.scheduleDailyReminder(habit.id, habit.name, habit.reminderTime);
            } else {
                await Notifications.cancelHabitNotifications(habit.id);
            }
            await Notifications.scheduleStreakWarning(habit.id, habit.name);
        }
    };

    const checkInHabit = async (habitId: string) => {
        const today = new Date().toISOString().split('T')[0];
        const hour = new Date().getHours();

        let newlyUnlocked: string[] = [];
        let currentStreak = 0;

        const updatedHabits = habits.map(h => {
            if (h.id === habitId) {
                const currentAchievements = h.achievements || [];
                const newHistory = { ...h.history, [today]: true };

                // Calculate streak with new history
                let streak = 0;
                let checkDate = new Date();
                for (let i = 0; i < 100; i++) {
                    const dateStr = checkDate.toISOString().split('T')[0];
                    if (newHistory[dateStr]) streak++;
                    else if (i !== 0) break;
                    checkDate.setDate(checkDate.getDate() - 1);
                }
                currentStreak = streak;

                // Calculate completion rate
                const startDate = new Date(h.startDate);
                const daysSinceStart = Math.floor((new Date().getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
                const completedCount = Object.keys(newHistory).filter(d => newHistory[d]).length;
                const completionRate = daysSinceStart > 0 ? (completedCount / daysSinceStart) * 100 : 0;

                // Check achievements
                ACHIEVEMENTS.forEach(ach => {
                    if (currentAchievements.includes(ach.id)) return;

                    let unlocked = false;
                    if (ach.type === 'milestone' && streak >= ach.requirement) unlocked = true;
                    if (ach.type === 'consistency' && daysSinceStart >= 5 && completionRate >= ach.requirement) unlocked = true;
                    if (ach.id === 'early_bird' && hour < 9) unlocked = true;
                    if (ach.id === 'starter_pack') unlocked = true;

                    if (unlocked) {
                        newlyUnlocked.push(ach.id);
                    }
                });

                // Custom milestone logic for 7, 14, 21 days
                if (streak >= 7 && !currentAchievements.includes('week_warrior') && !newlyUnlocked.includes('week_warrior')) newlyUnlocked.push('week_warrior');
                if (streak >= 14 && !currentAchievements.includes('fortnight_fighter') && !newlyUnlocked.includes('fortnight_fighter')) newlyUnlocked.push('fortnight_fighter');
                if (streak >= 21 && !currentAchievements.includes('habit_hero') && !newlyUnlocked.includes('habit_hero')) newlyUnlocked.push('habit_hero');

                return {
                    ...h,
                    history: newHistory,
                    achievements: [...currentAchievements, ...newlyUnlocked]
                };
            }
            return h;
        });

        await saveHabits(updatedHabits);

        // Calculate XP rewards
        let xpGained = XP_REWARDS.CHECK_IN;
        xpGained += currentStreak * XP_REWARDS.STREAK_BONUS;
        if (newlyUnlocked.length > 0) {
            xpGained += XP_REWARDS.ACHIEVEMENT * newlyUnlocked.length;
        }

        // Check daily challenge
        const dailyChallenge = getDailyChallenge();
        const challengeKey = `${today}_${dailyChallenge.id}`;
        const todayCheckIns = updatedHabits.filter(h => h.history[today]).length;
        const maxStreak = Math.max(...updatedHabits.map(h => getStreak(h.id)));
        
        if (!gamification.completedChallenges[challengeKey]) {
            const challengeCompleted = checkChallengeCompletion(
                dailyChallenge,
                todayCheckIns,
                maxStreak,
                habits.length,
                hour
            );
            
            if (challengeCompleted) {
                xpGained += dailyChallenge.xpReward;
                gamification.completedChallenges[challengeKey] = true;
            }
        }

        // Update gamification
        const oldLevel = gamification.level;
        const newXp = gamification.xp + xpGained;
        const newLevel = calculateLevel(newXp);
        const leveledUp = newLevel > oldLevel;

        await saveGamification({
            xp: newXp,
            level: newLevel,
            completedChallenges: gamification.completedChallenges,
            unlockedThemes: gamification.unlockedThemes,
        });

        return { achievements: newlyUnlocked, xpGained, leveledUp };
    };

    const deleteHabit = async (habitId: string | string[]) => {
        const idsToDelete = Array.isArray(habitId) ? habitId : [habitId];
        const updatedHabits = habits.filter(h => !idsToDelete.includes(h.id));
        await saveHabits(updatedHabits);
        
        // Cancel notifications for all deleted habits
        for (const id of idsToDelete) {
            await Notifications.cancelHabitNotifications(id);
        }
    };

    const getHabit = (habitId: string) => {
        return habits.find(h => h.id === habitId);
    }

    const getStreak = (habitId: string) => {
        const habit = habits.find(h => h.id === habitId);
        if (!habit) return 0;

        let currentDate = new Date();
        let streak = 0;

        for (let i = 0; i < 100; i++) {
            const dateStr = currentDate.toISOString().split('T')[0];
            if (habit.history[dateStr]) {
                streak++;
            } else {
                const isToday = i === 0;
                if (!isToday) {
                    break;
                }
            }
            currentDate.setDate(currentDate.getDate() - 1);
        }
        return streak;
    };

    const getBestStreak = (habitId: string) => {
        const habit = habits.find(h => h.id === habitId);
        if (!habit) return 0;

        if (Object.keys(habit.history).length === 0) return 0;

        const startDate = new Date(habit.startDate);
        const today = new Date();

        let maxStreak = 0;
        let currentStreak = 0;
        let checkDate = new Date(startDate);

        while (checkDate <= today) {
            const dateStr = checkDate.toISOString().split('T')[0];

            if (habit.history[dateStr]) {
                currentStreak++;
                maxStreak = Math.max(maxStreak, currentStreak);
            } else {
                currentStreak = 0;
            }

            checkDate.setDate(checkDate.getDate() + 1);
        }

        return maxStreak;
    };

    const getCompletionRate = (habitId: string) => {
        const habit = habits.find(h => h.id === habitId);
        if (!habit) return 0;

        const startDate = new Date(habit.startDate);
        const today = new Date();

        const daysSinceStart = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;
        const completedDays = Object.keys(habit.history).filter(date => habit.history[date]).length;

        if (daysSinceStart === 0) return 0;
        return Math.round((completedDays / daysSinceStart) * 100);
    };

    const unlockThemeByAd = async (themeId: string) => {
        const updatedGamification = {
            ...gamification,
            unlockedThemes: [...gamification.unlockedThemes, themeId]
        };
        setGamification(updatedGamification);
        await AsyncStorage.setItem(GAMIFICATION_KEY, JSON.stringify(updatedGamification));
    };

    return (
        <HabitContext.Provider
            value={{
                habits,
                gamification,
                isLoading,
                addHabit,
                updateHabit,
                checkInHabit,
                deleteHabit,
                getStreak,
                getBestStreak,
                getCompletionRate,
                getHabit,
                unlockThemeByAd
            }}
        >
            {children}
        </HabitContext.Provider>
    );
};

export const useHabit = () => {
    const context = useContext(HabitContext);
    if (context === undefined) {
        throw new Error('useHabit must be used within a HabitProvider');
    }
    return context;
};
