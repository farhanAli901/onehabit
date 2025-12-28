import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { BorderRadius, Colors, Spacing, Typography } from '../../constants/Colors';

interface NativeAdProps {
    style?: any;
}

export const NativeAd: React.FC<NativeAdProps> = ({ style }) => {
    // Note: react-native-google-mobile-ads doesn't have full native ad support yet
    // This is a placeholder that shows where the native ad will be
    // You'll need to use a different package like @react-native-admob/admob or implement native modules
    
    return (
        <View style={[styles.container, style]}>
            <View style={styles.adBadge}>
                <Text style={styles.adBadgeText}>Ad</Text>
            </View>
            <Text style={styles.placeholderText}>Native Ad Placeholder</Text>
            <Text style={styles.placeholderSubtext}>
                Native ads require additional native module setup
            </Text>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.card,
        borderRadius: BorderRadius.lg,
        padding: Spacing.md,
        marginVertical: Spacing.sm,
        borderWidth: 1,
        borderColor: Colors.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    adBadge: {
        position: 'absolute',
        top: Spacing.xs,
        right: Spacing.xs,
        backgroundColor: Colors.primary,
        paddingHorizontal: Spacing.xs,
        paddingVertical: 2,
        borderRadius: BorderRadius.sm,
    },
    adBadgeText: {
        color: 'white',
        fontSize: 10,
        fontWeight: '600',
    },
    placeholderText: {
        fontSize: Typography.md,
        fontWeight: '600',
        color: Colors.text,
        marginBottom: Spacing.xs,
    },
    placeholderSubtext: {
        fontSize: Typography.sm,
        color: Colors.textSecondary,
    },
});

