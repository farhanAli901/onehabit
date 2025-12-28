import { Habit } from '../context/HabitContext';

/**
 * Get completion rate for a habit
 * @param habit The habit to analyze
 * @returns Completion rate as a percentage (0-100)
 */
export const getCompletionRate = (habit: Habit): number => {
    const startDate = new Date(habit.startDate);
    const today = new Date();

    // Calculate days since start
    const daysSinceStart = Math.floor((today.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)) + 1;

    // Count completed days
    const completedDays = Object.keys(habit.history).filter(date => habit.history[date]).length;

    // Calculate percentage
    if (daysSinceStart === 0) return 0;
    return Math.round((completedDays / daysSinceStart) * 100);
};

/**
 * Get the best (longest) streak for a habit
 * @param habit The habit to analyze
 * @returns The longest consecutive streak
 */
export const getBestStreak = (habit: Habit): number => {
    if (Object.keys(habit.history).length === 0) return 0;

    const startDate = new Date(habit.startDate);
    const today = new Date();

    let maxStreak = 0;
    let currentStreak = 0;
    let checkDate = new Date(startDate);

    // Iterate through each day from start to today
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

/**
 * Get weekly completion data (last 7 days)
 * @param habit The habit to analyze
 * @returns Array of 7 numbers (0 or 1) representing completion for each day
 */
export const getWeeklyData = (habit: Habit): number[] => {
    const data: number[] = [];
    const today = new Date();

    for (let i = 6; i >= 0; i--) {
        const checkDate = new Date(today);
        checkDate.setDate(today.getDate() - i);
        const dateStr = checkDate.toISOString().split('T')[0];
        data.push(habit.history[dateStr] ? 1 : 0);
    }

    return data;
};

/**
 * Get monthly completion data (last 30 days)
 * @param habit The habit to analyze
 * @returns Array of 30 numbers (0 or 1) representing completion for each day
 */
export const getMonthlyData = (habit: Habit): number[] => {
    const data: number[] = [];
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
        const checkDate = new Date(today);
        checkDate.setDate(today.getDate() - i);
        const dateStr = checkDate.toISOString().split('T')[0];
        data.push(habit.history[dateStr] ? 1 : 0);
    }

    return data;
};

/**
 * Get calendar heatmap data for a specific month
 * @param habit The habit to analyze
 * @param year Year to get data for
 * @param month Month to get data for (0-11)
 * @returns Object with date strings as keys and completion status as values
 */
export const getCalendarData = (habit: Habit, year: number, month: number): Record<string, boolean> => {
    const data: Record<string, boolean> = {};
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const dateStr = date.toISOString().split('T')[0];
        data[dateStr] = habit.history[dateStr] || false;
    }

    return data;
};

/**
 * Get day labels for the week
 * @returns Array of day labels ['M', 'T', 'W', 'T', 'F', 'S', 'S']
 */
export const getWeekDayLabels = (): string[] => {
    return ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
};

/**
 * Get the dates for the last 7 days
 * @returns Array of date strings in format 'MMM DD'
 */
export const getWeekDateLabels = (): string[] => {
    const labels: string[] = [];
    const today = new Date();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        labels.push(`${months[date.getMonth()]} ${date.getDate()}`);
    }

    return labels;
};
