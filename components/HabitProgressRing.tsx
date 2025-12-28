import React from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { Colors } from '../constants/Colors';

interface HabitProgressRingProps {
    completedDays: number; // 0 to 21
    totalDays?: number;
    size?: number;
    strokeWidth?: number;
    color?: string;
}

const GAP_ANGLE = 4; // Degrees between segments

export const HabitProgressRing: React.FC<HabitProgressRingProps> = ({
    completedDays,
    totalDays = 21,
    size = 260,
    strokeWidth = 20,
    color = Colors.primary
}) => {
    const radius = (size - strokeWidth) / 2;
    const center = size / 2;
    const segmentAngle = 360 / totalDays;
    const arcAngle = segmentAngle - GAP_ANGLE;

    const polarToCartesian = (centerX: number, centerY: number, radius: number, angleInDegrees: number) => {
        const angleInRadians = (angleInDegrees - 90) * Math.PI / 180.0;
        return {
            x: centerX + (radius * Math.cos(angleInRadians)),
            y: centerY + (radius * Math.sin(angleInRadians))
        };
    };

    const createArc = (index: number) => {
        const startAngle = index * segmentAngle;
        const endAngle = startAngle + arcAngle;
        const start = polarToCartesian(center, center, radius, endAngle);
        const end = polarToCartesian(center, center, radius, startAngle);
        const largeArcFlag = arcAngle <= 180 ? "0" : "1";
        return [
            "M", start.x, start.y,
            "A", radius, radius, 0, largeArcFlag, 0, end.x, end.y
        ].join(" ");
    };

    return (
        <View style={{ width: size, height: size }}>
            <Svg width={size} height={size}>
                {Array.from({ length: totalDays }).map((_, index) => {
                    const segmentColor = index < completedDays ? color : '#E0E0E0';
                    return (
                        <Path
                            key={index}
                            d={createArc(index)}
                            stroke={segmentColor}
                            strokeWidth={strokeWidth}
                            fill="none"
                            strokeLinecap="round"
                        />
                    );
                })}
            </Svg>
        </View>
    );
};
