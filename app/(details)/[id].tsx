import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Animated, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BannerAd } from '../../components/ads/BannerAd';
import { useInterstitialAd } from '../../components/ads/InterstitialAd';
import { useRewardedAd } from '../../components/ads/RewardedAd';
import { BadgeCard } from '../../components/BadgeCard';
import { CalendarHeatmap } from '../../components/CalendarHeatmap';
import { ConfettiAnimation } from '../../components/ConfettiAnimation';
import { CustomizationModal } from '../../components/CustomizationModal';
import { HabitProgressRing } from '../../components/HabitProgressRing';
import { StatCard } from '../../components/StatCard';
import { WeeklyChart } from '../../components/WeeklyChart';
import { ACHIEVEMENTS } from '../../constants/Achievements';
import { getCalendarData, getWeeklyData } from '../../constants/AnalyticsUtils';
import { BorderRadius, Colors, Spacing, Typography } from '../../constants/Colors';
import { Habit, useHabit } from '../../context/HabitContext';
import { useTheme } from '../../context/ThemeContext';
import { shareAchievement, shareCompletion, shareHabitStreak, shareMilestone } from '../../utils/SocialSharing';

export default function HabitDetail() {
    const { id } = useLocalSearchParams();
    const { getHabit, checkInHabit, updateHabit, deleteHabit, getStreak, getBestStreak, getCompletionRate, gamification } = useHabit();
    const { colors, theme } = useTheme();
    const router = useRouter();

    // Ad hooks
    const { loaded: rewardedLoaded, showRewardedAd, rewardAmount } = useRewardedAd();
    const { loaded: interstitialLoaded, showInterstitialAd } = useInterstitialAd();

    const [habit, setHabit] = useState<Habit | undefined>(undefined);
    const [todayDone, setTodayDone] = useState(false);
    const [completedCount, setCompletedCount] = useState(0);

    // Analytics state
    const today = new Date();
    const [heatmapMonth, setHeatmapMonth] = useState(today.getMonth());
    const [heatmapYear, setHeatmapYear] = useState(today.getFullYear());

    // Celebration state
    const [showConfetti, setShowConfetti] = useState(false);
    const [milestoneMsg, setMilestoneMsg] = useState<string | null>(null);

    // Edit state
    const [editModalVisible, setEditModalVisible] = useState(false);
    
    // Rewarded ad state
    const [showRewardedOffer, setShowRewardedOffer] = useState(false);

    // Force refresh when screen focuses or ID changes
    useEffect(() => {
        if (typeof id === 'string') {
            const data = getHabit(id);
            setHabit(data);
            if (data) {
                const today = new Date().toISOString().split('T')[0];
                setTodayDone(!!data.history[today]);
                setCompletedCount(Object.keys(data.history).length);
            }
        }
    }, [id, getHabit]); // dependency on getHabit might cause loop if context creates new func ref, but normally ok.

    const handleCheckIn = async () => {
        if (habit) {
            const result = await checkInHabit(habit.id);
            setTodayDone(true);
            const newCount = completedCount + 1;
            setCompletedCount(newCount);

            const currentStreak = getStreak(habit.id);

            // Show XP gained
            const xpMessage = result.leveledUp 
                ? `+${result.xpGained} XP | 🎉 Level ${gamification.level} → ${gamification.level + 1}!`
                : `+${result.xpGained} XP`;
            setMilestoneMsg(xpMessage);
            setTimeout(() => setMilestoneMsg(null), 3000);

            // Show rewarded ad offer after check-in
            if (rewardedLoaded) {
                setShowRewardedOffer(true);
            }

            // Celebration
            if (result.achievements.length > 0) {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
                setShowConfetti(true);

                // Get most significant achievement title for message
                const latestAch = ACHIEVEMENTS.find(a => a.id === result.achievements[result.achievements.length - 1]);
                if (latestAch) {
                    setTimeout(() => {
                        setMilestoneMsg(`Unlocked: ${latestAch.title}! 🏆`);
                    }, 3200);
                    setTimeout(() => setMilestoneMsg(null), 7000);

                    // Offer to share achievement
                    setTimeout(() => {
                        Alert.alert(
                            '🏆 Achievement Unlocked!',
                            `${latestAch.title}\n\nShare your success with friends?`,
                            [
                                { text: 'Not Now', style: 'cancel' },
                                { text: 'Share', onPress: () => shareAchievement(habit.name, latestAch.title, currentStreak) }
                            ]
                        );
                    }, 1000);
                }
            } else {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

                // Show interstitial on milestones (7, 14, 21 days)
                if (currentStreak === 7 || currentStreak === 14 || currentStreak === 21) {
                    // Show interstitial ad first
                    if (interstitialLoaded) {
                        showInterstitialAd(() => {
                            // After ad closes, show share prompt
                            setTimeout(() => {
                                Alert.alert(
                                    currentStreak === 21 ? '🎊 21 Days Complete!' : `${currentStreak === 7 ? '⭐' : '🌟'} ${currentStreak} Day Milestone!`,
                                    currentStreak === 21 
                                        ? 'Congratulations! You\'ve completed the 21-day challenge! Share your success?'
                                        : `Great progress! Share your ${currentStreak}-day streak?`,
                                    [
                                        { text: 'Not Now', style: 'cancel' },
                                        { 
                                            text: 'Share', 
                                            onPress: () => currentStreak === 21 
                                                ? shareCompletion(habit.name)
                                                : shareMilestone(habit.name, currentStreak)
                                        }
                                    ]
                                );
                            }, 500);
                        });
                    } else {
                        // If ad not loaded, show share prompt directly
                        setTimeout(() => {
                            Alert.alert(
                                currentStreak === 21 ? '🎊 21 Days Complete!' : `${currentStreak === 7 ? '⭐' : '🌟'} ${currentStreak} Day Milestone!`,
                                currentStreak === 21 
                                    ? 'Congratulations! You\'ve completed the 21-day challenge! Share your success?'
                                    : `Great progress! Share your ${currentStreak}-day streak?`,
                                [
                                    { text: 'Not Now', style: 'cancel' },
                                    { 
                                        text: 'Share', 
                                        onPress: () => currentStreak === 21 
                                            ? shareCompletion(habit.name)
                                            : shareMilestone(habit.name, currentStreak)
                                    }
                                ]
                            );
                        }, 500);
                    }
                }
            }
        }
    };

    const handleWatchRewardedAd = () => {
        showRewardedAd(async () => {
            // Award bonus XP
            const updatedHabit = await getHabit(id as string);
            if (updatedHabit) {
                setMilestoneMsg(`+${rewardAmount} Bonus XP! 🎁`);
                setTimeout(() => setMilestoneMsg(null), 3000);
            }
            setShowRewardedOffer(false);
        });
    };

    const handleUpdateHabit = async (name: string, color: string, icon: string, reminderTime: string | null) => {
        if (habit) {
            await updateHabit(habit.id, { name, color, icon, reminderTime });
            setHabit({ ...habit, name, color, icon, reminderTime });
            setEditModalVisible(false);
        }
    };

    const handleDelete = () => {
        Alert.alert(
            "Delete Habit",
            "Are you sure? This cannot be undone.",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Delete", style: "destructive", onPress: async () => {
                        if (habit) {
                            await deleteHabit(habit.id);
                            router.back();
                        }
                    }
                }
            ]
        )
    }

    const handlePreviousMonth = () => {
        if (heatmapMonth === 0) {
            setHeatmapMonth(11);
            setHeatmapYear(heatmapYear - 1);
        } else {
            setHeatmapMonth(heatmapMonth - 1);
        }
    };

    const handleNextMonth = () => {
        if (heatmapMonth === 11) {
            setHeatmapMonth(0);
            setHeatmapYear(heatmapYear + 1);
        } else {
            setHeatmapMonth(heatmapMonth + 1);
        }
    };

    if (!habit) return null;

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <LinearGradient colors={[colors.background, theme === 'vibrant' ? colors.secondary + '20' : colors.primary + '10']} style={StyleSheet.absoluteFill} />
            <SafeAreaView style={styles.safeArea}>
                {/* Banner Ad at Top */}
                <View style={styles.headerAdContainer}>
                    <BannerAd />
                </View>

                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.text} />
                    </TouchableOpacity>
                    <View style={styles.headerRight}>
                        <TouchableOpacity onPress={() => setEditModalVisible(true)} style={styles.headerBtn}>
                            <Ionicons name="create-outline" size={24} color={colors.primary} />
                        </TouchableOpacity>
                        <TouchableOpacity
                            onPress={() => shareHabitStreak(habit.name, getStreak(habit.id), getCompletionRate(habit.id))}
                            style={styles.headerBtn}
                        >
                            <Ionicons name="share-outline" size={24} color={colors.primary} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={handleDelete} style={styles.headerBtn}>
                            <Ionicons name="trash-outline" size={24} color={colors.error} />
                        </TouchableOpacity>
                    </View>
                </View>

                <CustomizationModal
                    visible={editModalVisible}
                    initialName={habit.name}
                    initialColor={habit.color}
                    initialReminderTime={habit.reminderTime}
                    onClose={() => setEditModalVisible(false)}
                    onSave={handleUpdateHabit}
                />

                {showConfetti && (
                    <ConfettiAnimation onAnimationComplete={() => setShowConfetti(false)} />
                )}

                {milestoneMsg && (
                    <Animated.View style={styles.milestoneOverlay}>
                        <Text style={styles.milestoneText}>{milestoneMsg}</Text>
                    </Animated.View>
                )}

                <ScrollView
                    style={styles.scrollView}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    <Text style={[styles.habitTitle, { color: colors.text }]}>{habit.name}</Text>
                    <Text style={[styles.habitDesc, { color: colors.textSecondary }]}>{habit.description}</Text>

                    {habit.reminderTime && (
                        <View style={[styles.reminderBadge, { backgroundColor: colors.card }]}>
                            <Ionicons name="notifications" size={16} color={colors.primary} />
                            <Text style={[styles.reminderText, { color: colors.textSecondary }]}>
                                Reminder at {habit.reminderTime}
                            </Text>
                        </View>
                    )}

                    <View style={styles.ringContainer}>
                        <HabitProgressRing completedDays={completedCount} size={240} strokeWidth={20} color={habit.color} />
                        <View style={styles.centerText}>
                            <Ionicons name={habit.icon as any} size={40} color={habit.color} style={{ marginBottom: -Spacing.xs }} />
                            <Text style={[styles.daysText, { color: habit.color }]}>{Math.max(21 - completedCount, 0)}</Text>
                            <Text style={styles.daysLabel}>Days Left</Text>
                        </View>
                    </View>

                    <View style={styles.streakBadge}>
                        <Ionicons name="flame" size={20} color="#FF5722" />
                        <Text style={[styles.streakText, { color: colors.text }]}>{getStreak(habit.id)} Day Streak</Text>
                    </View>

                    {/* Analytics Section */}
                    <View style={styles.analyticsSection}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>Insights</Text>

                        {/* Stats Row */}
                        <View style={styles.statsRow}>
                            <StatCard
                                icon="trophy"
                                iconColor="#FF9800"
                                label="Best Streak"
                                value={`${getBestStreak(habit.id)} days`}
                            />
                            <StatCard
                                icon="checkmark-circle"
                                iconColor="#4CAF50"
                                label="Completion"
                                value={`${getCompletionRate(habit.id)}%`}
                            />
                        </View>

                        {/* Weekly Chart */}
                        <View style={styles.chartContainer}>
                            <WeeklyChart
                                data={getWeeklyData(habit)}
                                color={habit.color}
                            />
                        </View>

                        {/* Calendar Heatmap */}
                        <View style={styles.heatmapContainer}>
                            <CalendarHeatmap
                                year={heatmapYear}
                                month={heatmapMonth}
                                data={getCalendarData(habit, heatmapYear, heatmapMonth)}
                                color={habit.color}
                                onPreviousMonth={handlePreviousMonth}
                                onNextMonth={handleNextMonth}
                            />
                        </View>

                        {/* Achievements Section */}
                        <View style={styles.achievementsSection}>
                            <Text style={[styles.sectionTitle, { color: colors.text }]}>Achievements</Text>
                            <View style={styles.badgesGrid}>
                                {ACHIEVEMENTS
                                    .sort((a, b) => {
                                        const aUnlocked = habit.achievements?.includes(a.id) || false;
                                        const bUnlocked = habit.achievements?.includes(b.id) || false;
                                        if (aUnlocked && !bUnlocked) return -1;
                                        if (!aUnlocked && bUnlocked) return 1;
                                        return 0;
                                    })
                                    .map(ach => (
                                        <BadgeCard
                                            key={ach.id}
                                            title={ach.title}
                                            description={ach.description}
                                            icon={ach.icon}
                                            color={ach.color}
                                            isUnlocked={habit.achievements?.includes(ach.id) || false}
                                            unlockedAt={habit.startDate} // Simplified for now
                                        />
                                    ))
                                }
                            </View>
                        </View>
                    </View>
                </ScrollView>

                <View style={[styles.footer, { backgroundColor: colors.background, borderTopWidth: 1, borderTopColor: colors.border }]}>
                    {showRewardedOffer && rewardedLoaded && (
                        <TouchableOpacity
                            style={[styles.rewardedAdOffer, { backgroundColor: '#FFD700' }]}
                            onPress={handleWatchRewardedAd}
                        >
                            <Ionicons name="gift" size={24} color="#000" />
                            <View style={styles.rewardedAdText}>
                                <Text style={styles.rewardedAdTitle}>Watch Ad for +{rewardAmount} Bonus XP! 🎁</Text>
                                <Text style={styles.rewardedAdSubtitle}>Tap to watch (optional)</Text>
                            </View>
                            <TouchableOpacity
                                style={styles.closeRewardedOffer}
                                onPress={() => setShowRewardedOffer(false)}
                            >
                                <Ionicons name="close-circle" size={24} color="#000" />
                            </TouchableOpacity>
                        </TouchableOpacity>
                    )}
                    
                    <TouchableOpacity
                        style={[styles.checkBtn, todayDone && styles.checkBtnDone, { backgroundColor: todayDone ? (theme === 'dark' ? '#333' : '#B0BEC5') : habit.color }]}
                        onPress={handleCheckIn}
                        disabled={todayDone}
                    >
                        <Text style={styles.checkBtnText}>{todayDone ? "Good Job!" : "Check In"}</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    safeArea: {
        flex: 1,
    },
    headerAdContainer: {
        paddingHorizontal: Spacing.md,
        paddingTop: Spacing.xs,
        backgroundColor: 'transparent',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        minHeight: 56,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    headerBtn: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        alignItems: 'center',
        paddingTop: Spacing.md,
        paddingBottom: Spacing.xl,
    },
    habitTitle: {
        fontSize: 32,
        fontWeight: 'bold',
        color: Colors.text,
        textAlign: 'center',
    },
    habitDesc: {
        fontSize: Typography.md,
        color: Colors.textSecondary,
        marginBottom: Spacing.xxl,
    },
    ringContainer: {
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    centerText: {
        position: 'absolute',
        alignItems: 'center',
    },
    daysText: {
        fontSize: 56,
        fontWeight: 'bold',
    },
    daysLabel: {
        fontSize: Typography.sm,
        color: Colors.textSecondary,
        textTransform: 'uppercase',
    },
    streakBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.sm,
        borderRadius: BorderRadius.circle,
        gap: Spacing.sm,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    streakText: {
        fontSize: Typography.md,
        fontWeight: '600',
        color: Colors.text,
    },
    footer: {
        padding: Spacing.xl,
    },
    checkBtn: {
        paddingVertical: Spacing.lg,
        borderRadius: BorderRadius.xl,
        alignItems: 'center',
    },
    checkBtnDone: {
        opacity: 0.9,
    },
    checkBtnText: {
        color: 'white',
        fontSize: Typography.lg,
        fontWeight: 'bold',
    },
    analyticsSection: {
        width: '100%',
        paddingHorizontal: Spacing.lg,
        marginTop: Spacing.xl,
        gap: Spacing.md,
    },
    sectionTitle: {
        fontSize: Typography.lg,
        fontWeight: 'bold',
        color: Colors.text,
        marginBottom: Spacing.sm,
    },
    statsRow: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    chartContainer: {
        width: '100%',
    },
    heatmapContainer: {
        width: '100%',
    },
    milestoneOverlay: {
        position: 'absolute',
        top: 100,
        left: 20,
        right: 20,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        zIndex: 1000,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 10,
    },
    milestoneText: {
        fontSize: Typography.lg,
        fontWeight: 'bold',
        color: Colors.primary,
        textAlign: 'center',
    },
    achievementsSection: {
        width: '100%',
        marginTop: Spacing.xl,
    },
    badgesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginTop: Spacing.sm,
    },
    reminderBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        borderRadius: BorderRadius.md,
        gap: Spacing.xs,
        marginBottom: Spacing.lg,
        borderWidth: 1,
        borderColor: '#EEE',
    },
    reminderText: {
        fontSize: Typography.xs,
        fontWeight: '600',
    },
    rewardedAdOffer: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        gap: Spacing.sm,
    },
    rewardedAdText: {
        flex: 1,
    },
    rewardedAdTitle: {
        fontSize: Typography.md,
        fontWeight: '700',
        color: '#000',
    },
    rewardedAdSubtitle: {
        fontSize: Typography.xs,
        color: '#333',
        marginTop: 2,
    },
    closeRewardedOffer: {
        padding: Spacing.xs,
    },
});
