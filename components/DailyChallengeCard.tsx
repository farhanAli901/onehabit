import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BorderRadius, Colors, Spacing, Typography } from '../constants/Colors';
import { DailyChallenge } from '../constants/Gamification';

interface DailyChallengeCardProps {
    challenge: DailyChallenge;
    isCompleted: boolean;
}

export const DailyChallengeCard: React.FC<DailyChallengeCardProps> = ({ challenge, isCompleted }) => {
    return (
        <View style={[styles.container, isCompleted && styles.completed]}>
            <View style={styles.iconContainer}>
                <Ionicons 
                    name={challenge.icon as any} 
                    size={28} 
                    color={isCompleted ? Colors.success : Colors.primary} 
                />
            </View>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>{challenge.title}</Text>
                    {isCompleted && (
                        <Ionicons name="checkmark-circle" size={20} color={Colors.success} />
                    )}
                </View>
                <Text style={styles.description}>{challenge.description}</Text>
                <View style={styles.rewardBadge}>
                    <Ionicons name="star" size={14} color="#FFD700" />
                    <Text style={styles.rewardText}>+{challenge.xpReward} XP</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: 'white',
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    completed: {
        backgroundColor: '#F1F8E9',
        borderColor: Colors.success,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: Colors.background,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.md,
    },
    content: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.xs,
    },
    title: {
        fontSize: Typography.md,
        fontWeight: '700',
        color: Colors.text,
    },
    description: {
        fontSize: Typography.sm,
        color: Colors.textSecondary,
        marginBottom: Spacing.xs,
    },
    rewardBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.xs,
        alignSelf: 'flex-start',
        backgroundColor: '#FFF9E6',
        paddingHorizontal: Spacing.sm,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
    },
    rewardText: {
        fontSize: Typography.xs,
        fontWeight: '600',
        color: '#F57F17',
    },
});

