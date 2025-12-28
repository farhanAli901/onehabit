import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Rect } from 'react-native-svg';
import { BorderRadius, Spacing, Typography } from '../constants/Colors';

interface WeeklyChartProps {
    data: number[]; // Array of 7 values (0 or 1)
    color: string;
    labels?: string[]; // Optional custom labels
}

export const WeeklyChart: React.FC<WeeklyChartProps> = ({
    data,
    color,
    labels = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
}) => {
    const chartHeight = 120;
    const barWidth = 30;
    const gap = 8;
    const chartWidth = (barWidth + gap) * 7 - gap;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Weekly Progress</Text>
            <View style={styles.chartContainer}>
                <Svg width={chartWidth} height={chartHeight}>
                    {data.map((value, index) => {
                        const x = index * (barWidth + gap);
                        const barHeight = value === 1 ? chartHeight - 30 : 10;
                        const y = chartHeight - 30 - barHeight;

                        return (
                            <Rect
                                key={index}
                                x={x}
                                y={y}
                                width={barWidth}
                                height={barHeight}
                                fill={value === 1 ? color : '#E0E0E0'}
                                rx={4}
                            />
                        );
                    })}
                </Svg>
                <View style={styles.labelsContainer}>
                    {labels.map((label, index) => (
                        <Text
                            key={index}
                            style={[
                                styles.label,
                                { width: barWidth, marginRight: index < 6 ? gap : 0 }
                            ]}
                        >
                            {label}
                        </Text>
                    ))}
                </View>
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
    title: {
        fontSize: Typography.md,
        fontWeight: '600',
        color: '#1A1A1A',
        marginBottom: Spacing.md,
    },
    chartContainer: {
        alignItems: 'center',
    },
    labelsContainer: {
        flexDirection: 'row',
        marginTop: Spacing.xs,
    },
    label: {
        fontSize: Typography.xs,
        color: '#666',
        textAlign: 'center',
    },
});
