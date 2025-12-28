// XP Rewards
export const XP_REWARDS = {
    CHECK_IN: 10,
    STREAK_BONUS: 5, // per streak day
    ACHIEVEMENT: 50,
    CHALLENGE_COMPLETE: 30,
    FIRST_HABIT: 20,
};

// Level System
export const calculateLevel = (xp: number): number => {
    return Math.floor(xp / 100) + 1;
};

export const getXpForNextLevel = (xp: number): number => {
    const currentLevel = calculateLevel(xp);
    return currentLevel * 100;
};

export const getXpProgress = (xp: number): number => {
    const currentLevelXp = (calculateLevel(xp) - 1) * 100;
    return xp - currentLevelXp;
};

// Theme Unlocking
export interface UnlockableTheme {
    id: string;
    name: string;
    requiredLevel: number;
    colors: {
        primary: string;
        secondary: string;
    };
}

export const UNLOCKABLE_THEMES: UnlockableTheme[] = [
    { id: 'vibrant', name: '🎨 Vibrant Colors', requiredLevel: 2, colors: { primary: '#6200EE', secondary: '#03DAC6' } },
    { id: 'ocean', name: '🌊 Ocean Blue', requiredLevel: 3, colors: { primary: '#0288D1', secondary: '#01579B' } },
    { id: 'sunset', name: '🌅 Sunset Orange', requiredLevel: 5, colors: { primary: '#FF6F00', secondary: '#E65100' } },
    { id: 'forest', name: '🌲 Forest Green', requiredLevel: 7, colors: { primary: '#2E7D32', secondary: '#1B5E20' } },
    { id: 'royal', name: '👑 Royal Purple', requiredLevel: 10, colors: { primary: '#6A1B9A', secondary: '#4A148C' } },
    { id: 'neon', name: '⚡ Neon Pink', requiredLevel: 15, colors: { primary: '#E91E63', secondary: '#C2185B' } },
    { id: 'gold', name: '✨ Golden Hour', requiredLevel: 20, colors: { primary: '#F9A825', secondary: '#F57F17' } },
];

// Daily Challenges
export interface DailyChallenge {
    id: string;
    title: string;
    description: string;
    xpReward: number;
    icon: string;
    type: 'check_in' | 'streak' | 'early' | 'multiple';
    requirement: number;
}

export const DAILY_CHALLENGES: DailyChallenge[] = [
    {
        id: 'early_bird',
        title: 'Early Bird',
        description: 'Check in before 9 AM',
        xpReward: 30,
        icon: 'sunny',
        type: 'early',
        requirement: 1,
    },
    {
        id: 'hat_trick',
        title: 'Hat Trick',
        description: 'Check in 3 habits today',
        xpReward: 40,
        icon: 'trophy',
        type: 'multiple',
        requirement: 3,
    },
    {
        id: 'consistency_king',
        title: 'Consistency King',
        description: 'Maintain a 5-day streak',
        xpReward: 35,
        icon: 'flame',
        type: 'streak',
        requirement: 5,
    },
    {
        id: 'perfect_day',
        title: 'Perfect Day',
        description: 'Check in all your habits',
        xpReward: 50,
        icon: 'star',
        type: 'multiple',
        requirement: -1, // all habits
    },
    {
        id: 'weekly_warrior',
        title: 'Weekly Warrior',
        description: 'Check in 7 days in a row',
        xpReward: 45,
        icon: 'medal',
        type: 'streak',
        requirement: 7,
    },
];

// Get random daily challenge
export const getDailyChallenge = (date: Date = new Date()): DailyChallenge => {
    const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
    const index = seed % DAILY_CHALLENGES.length;
    return DAILY_CHALLENGES[index];
};

// Check if challenge is completed
export const checkChallengeCompletion = (
    challenge: DailyChallenge,
    todayCheckIns: number,
    maxStreak: number,
    totalHabits: number,
    hour: number
): boolean => {
    switch (challenge.type) {
        case 'early':
            return hour < 9 && todayCheckIns > 0;
        case 'multiple':
            if (challenge.requirement === -1) {
                return todayCheckIns >= totalHabits && totalHabits > 0;
            }
            return todayCheckIns >= challenge.requirement;
        case 'streak':
            return maxStreak >= challenge.requirement;
        case 'check_in':
            return todayCheckIns >= challenge.requirement;
        default:
            return false;
    }
};

