import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BorderRadius, Spacing, Typography } from '../constants/Colors';

interface StatCardProps {
    icon: keyof typeof Ionicons.glyphMap;
    iconColor: string;
    label: string;
    value: string | number;
    backgroundColor?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
    icon,
    iconColor,
    label,
    value,
    backgroundColor = 'white'
}) => {
    return (
        <View style={[styles.container, { backgroundColor }]}>
            <View style={[styles.iconContainer, { backgroundColor: iconColor + '20' }]}>
                <Ionicons name={icon} size={24} color={iconColor} />
            </View>
            <View style={styles.textContainer}>
                <Text style={styles.value}>{value}</Text>
                <Text style={styles.label}>{label}</Text>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        gap: Spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    iconContainer: {
        width: 48,
        height: 48,
        borderRadius: BorderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
    },
    textContainer: {
        flex: 1,
    },
    value: {
        fontSize: Typography.xl,
        fontWeight: 'bold',
        color: '#1A1A1A',
    },
    label: {
        fontSize: Typography.xs,
        color: '#666',
        marginTop: 2,
    },
});
