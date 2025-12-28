import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { BorderRadius, Spacing, Typography } from '../constants/Colors';

interface CalendarHeatmapProps {
    year: number;
    month: number; // 0-11
    data: Record<string, boolean>; // date string -> completion status
    color: string;
    onPreviousMonth: () => void;
    onNextMonth: () => void;
}

export const CalendarHeatmap: React.FC<CalendarHeatmapProps> = ({
    year,
    month,
    data,
    color,
    onPreviousMonth,
    onNextMonth
}) => {
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const firstDayOfMonth = new Date(year, month, 1).getDay();

    // Get day cells (including padding for alignment)
    const getDayCells = () => {
        const cells: (number | null)[] = [];

        // Add padding for days before the first of the month
        for (let i = 0; i < firstDayOfMonth; i++) {
            cells.push(null);
        }

        // Add actual days
        for (let day = 1; day <= daysInMonth; day++) {
            cells.push(day);
        }

        return cells;
    };

    const cells = getDayCells();
    const today = new Date();
    const isCurrentMonth = today.getMonth() === month && today.getFullYear() === year;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={onPreviousMonth} style={styles.navButton}>
                    <Ionicons name="chevron-back" size={20} color="#666" />
                </TouchableOpacity>
                <Text style={styles.monthLabel}>{monthNames[month]} {year}</Text>
                <TouchableOpacity onPress={onNextMonth} style={styles.navButton}>
                    <Ionicons name="chevron-forward" size={20} color="#666" />
                </TouchableOpacity>
            </View>

            <View style={styles.weekDaysRow}>
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
                    <Text key={index} style={styles.weekDay}>{day}</Text>
                ))}
            </View>

            <View style={styles.calendarGrid}>
                {cells.map((day, index) => {
                    if (day === null) {
                        return <View key={`empty-${index}`} style={styles.emptyCell} />;
                    }

                    const date = new Date(year, month, day);
                    const dateStr = date.toISOString().split('T')[0];
                    const isCompleted = data[dateStr] || false;
                    const isToday = isCurrentMonth && day === today.getDate();

                    return (
                        <View
                            key={day}
                            style={[
                                styles.dayCell,
                                isCompleted && { backgroundColor: color },
                                isToday && styles.todayCell
                            ]}
                        >
                            <Text
                                style={[
                                    styles.dayText,
                                    isCompleted && styles.completedDayText,
                                    isToday && styles.todayText
                                ]}
                            >
                                {day}
                            </Text>
                        </View>
                    );
                })}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'white',
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.md,
    },
    navButton: {
        padding: Spacing.xs,
    },
    monthLabel: {
        fontSize: Typography.md,
        fontWeight: '600',
        color: '#1A1A1A',
    },
    weekDaysRow: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        marginBottom: Spacing.sm,
    },
    weekDay: {
        width: 36,
        textAlign: 'center',
        fontSize: Typography.xs,
        color: '#666',
        fontWeight: '600',
    },
    calendarGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 4,
    },
    dayCell: {
        width: 36,
        height: 36,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 6,
        backgroundColor: '#F0F0F0',
    },
    emptyCell: {
        width: 36,
        height: 36,
    },
    todayCell: {
        borderWidth: 2,
        borderColor: '#FF5722',
    },
    dayText: {
        fontSize: Typography.sm,
        color: '#666',
    },
    completedDayText: {
        color: 'white',
        fontWeight: '600',
    },
    todayText: {
        fontWeight: 'bold',
    },
});
