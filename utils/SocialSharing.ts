import { Share } from 'react-native';

/**
 * Share a habit streak achievement
 */
export const shareHabitStreak = async (habitName: string, streak: number, completionRate: number) => {
    try {
        const message = `🔥 I'm on a ${streak}-day streak with "${habitName}"! 💪\n\nCompletion Rate: ${completionRate}%\n\nBuilding consistency, one day at a time! 🌱\n\n#OneHabit #21DaysChallenge #Consistency`;

        await Share.share({
            message,
            title: 'My Habit Streak 🔥',
        });
    } catch (error) {
        console.error('Error sharing streak:', error);
    }
};

/**
 * Share achievement unlock
 */
export const shareAchievement = async (habitName: string, achievementTitle: string, streak: number) => {
    try {
        const message = `🏆 Achievement Unlocked: ${achievementTitle}!\n\nI just hit ${streak} days with "${habitName}"! 💪\n\nEvery day counts! 🎯\n\n#OneHabit #Achievement #Growth`;

        await Share.share({
            message,
            title: 'Achievement Unlocked! 🏆',
        });
    } catch (error) {
        console.error('Error sharing achievement:', error);
    }
};

/**
 * Share milestone (7, 14, 21 days)
 */
export const shareMilestone = async (habitName: string, days: number) => {
    try {
        const emoji = days === 7 ? '⭐' : days === 14 ? '🌟' : '🎉';
        const message = `${emoji} ${days} Days Strong! ${emoji}\n\n"${habitName}"\n\nI'm building lasting habits! Join me on the 21-day journey! 💪\n\n#OneHabit #21DaysChallenge #Milestone`;

        await Share.share({
            message,
            title: `${days} Days Milestone! ${emoji}`,
        });
    } catch (error) {
        console.error('Error sharing milestone:', error);
    }
};

/**
 * Share completion (21 days done)
 */
export const shareCompletion = async (habitName: string) => {
    try {
        const message = `🎊 I DID IT! 21 Days Complete! 🎊\n\n"${habitName}"\n\nI've successfully built a new habit! 🏆\nFeeling proud and unstoppable! 💪✨\n\n#OneHabit #21DaysChallenge #Success #HabitFormed`;

        await Share.share({
            message,
            title: '21 Days Complete! 🎊',
        });
    } catch (error) {
        console.error('Error sharing completion:', error);
    }
};

/**
 * Share overall progress
 */
export const shareProgress = async (totalHabits: number, totalStreak: number, bestCompletion: number) => {
    try {
        const message = `📊 My OneHabit Progress:\n\n✅ Active Habits: ${totalHabits}\n🔥 Total Streak Days: ${totalStreak}\n📈 Best Completion: ${bestCompletion}%\n\nConsistency is key! 🔑\n\n#OneHabit #Progress #SelfImprovement`;

        await Share.share({
            message,
            title: 'My OneHabit Progress 📊',
        });
    } catch (error) {
        console.error('Error sharing progress:', error);
    }
};
