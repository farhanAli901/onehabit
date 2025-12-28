import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BorderRadius, Spacing, Typography } from '../constants/Colors';

interface BadgeCardProps {
    title: string;
    description: string;
    icon: string;
    color: string;
    isUnlocked: boolean;
    unlockedAt?: string;
}

export const BadgeCard: React.FC<BadgeCardProps> = ({
    title,
    description,
    icon,
    color,
    isUnlocked,
    unlockedAt
}) => {
    return (
        <View style={[styles.container, !isUnlocked && styles.lockedContainer]}>
            <View style={[styles.iconContainer, { backgroundColor: isUnlocked ? color + '20' : '#F0F0F0' }]}>
                <Ionicons
                    name={icon as any}
                    size={32}
                    color={isUnlocked ? color : '#999'}
                />
                {!isUnlocked && (
                    <View style={styles.lockOverlay}>
                        <Ionicons name="lock-closed" size={16} color="#999" />
                    </View>
                )}
            </View>
            <View style={styles.textContainer}>
                <Text style={[styles.title, !isUnlocked && styles.lockedText]}>{title}</Text>
                <Text style={styles.description} numberOfLines={2}>{description}</Text>
                {isUnlocked && unlockedAt && (
                    <Text style={[styles.unlockedAt, { color }]}>
                        Unlocked {new Date(unlockedAt).toLocaleDateString()}
                    </Text>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '48%',
        backgroundColor: 'white',
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        alignItems: 'center',
        marginBottom: Spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    lockedContainer: {
        opacity: 0.7,
    },
    iconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.sm,
        position: 'relative',
    },
    lockOverlay: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: 'white',
        borderRadius: 10,
        width: 20,
        height: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EEE',
    },
    textContainer: {
        alignItems: 'center',
    },
    title: {
        fontSize: Typography.sm,
        fontWeight: 'bold',
        color: '#1A1A1A',
        textAlign: 'center',
        marginBottom: 2,
    },
    lockedText: {
        color: '#999',
    },
    description: {
        fontSize: 10,
        color: '#666',
        textAlign: 'center',
        marginBottom: 4,
    },
    unlockedAt: {
        fontSize: 9,
        fontWeight: '600',
    },
});
