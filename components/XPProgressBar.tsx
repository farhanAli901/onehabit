import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BorderRadius, Colors, Spacing, Typography } from '../constants/Colors';
import { getXpProgress } from '../constants/Gamification';

interface XPProgressBarProps {
    xp: number;
    level: number;
    color?: string;
}

export const XPProgressBar: React.FC<XPProgressBarProps> = ({ xp, level, color = Colors.primary }) => {
    const currentProgress = getXpProgress(xp);
    const nextLevelXp = 100;
    const progressPercentage = (currentProgress / nextLevelXp) * 100;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.levelBadge}>
                    <Ionicons name="trophy" size={16} color="#FFD700" />
                    <Text style={styles.levelText}>Level {level}</Text>
                </View>
                <Text style={styles.xpText}>{currentProgress}/{nextLevelXp} XP</Text>
            </View>
            <View style={styles.progressBarContainer}>
                <View style={[styles.progressBar, { width: `${progressPercentage}%`, backgroundColor: color }]} />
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
        marginBottom: Spacing.sm,
    },
    levelBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
    },
    levelText: {
        fontSize: Typography.md,
        fontWeight: '700',
        color: Colors.text,
    },
    xpText: {
        fontSize: Typography.sm,
        color: Colors.textSecondary,
        fontWeight: '600',
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: Colors.border,
        borderRadius: BorderRadius.sm,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        borderRadius: BorderRadius.sm,
    },
});

