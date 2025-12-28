export interface Achievement {
    id: string;
    title: string;
    description: string;
    icon: string;
    color: string;
    type: 'milestone' | 'consistency' | 'special';
    requirement: number; // e.g., 7 for 7-day streak
}

export const ACHIEVEMENTS: Achievement[] = [
    {
        id: 'week_warrior',
        title: 'Week Warrior',
        description: 'Completed a 7-day streak!',
        icon: 'flash',
        color: '#FF9800',
        type: 'milestone',
        requirement: 7
    },
    {
        id: 'fortnight_fighter',
        title: 'Fortnight Fighter',
        description: 'Completed a 14-day streak!',
        icon: 'shield-checkmark',
        color: '#9C27B0',
        type: 'milestone',
        requirement: 14
    },
    {
        id: 'habit_hero',
        title: 'Habit Hero',
        description: 'Completed the 21-day challenge!',
        icon: 'trophy',
        color: '#4CAF50',
        type: 'milestone',
        requirement: 21
    },
    {
        id: 'consistency_king',
        title: 'Consistency King',
        description: 'Achieved a 100% completion rate (min 5 days)',
        icon: 'ribbon',
        color: '#2196F3',
        type: 'consistency',
        requirement: 100
    },
    {
        id: 'early_bird',
        title: 'Early Bird',
        description: 'Checked in before 9 AM',
        icon: 'sunny',
        color: '#FBC02D',
        type: 'special',
        requirement: 1
    },
    {
        id: 'starter_pack',
        title: 'Starter Pack',
        description: 'First check-in completed!',
        icon: 'rocket',
        color: '#FF5722',
        type: 'special',
        requirement: 1
    }
];
