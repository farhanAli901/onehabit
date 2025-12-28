import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BannerAd } from '../components/ads/BannerAd';
import { useRewardedAd } from '../components/ads/RewardedAd';
import { XPProgressBar } from '../components/XPProgressBar';
import { BorderRadius, Spacing, Typography } from '../constants/Colors';
import { UNLOCKABLE_THEMES } from '../constants/Gamification';
import { useHabit } from '../context/HabitContext';
import { ThemeType, useTheme } from '../context/ThemeContext';

export default function Profile() {
    const { gamification, unlockThemeByAd } = useHabit();
    const { theme, setTheme, colors } = useTheme();
    const router = useRouter();
    const { loaded: rewardedLoaded, showRewardedAd } = useRewardedAd();

    const currentLevel = gamification.level;

    const handleUnlockByAd = (themeId: string, themeName: string) => {
        Alert.alert(
            '🎁 Unlock Theme Early',
            `Watch an ad to unlock "${themeName}" and get instant access to unique colors throughout your entire app!`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Watch Ad',
                    onPress: () => {
                        showRewardedAd(async () => {
                            await unlockThemeByAd(themeId);
                            setTheme(themeId as ThemeType);
                            Alert.alert(
                                '🎉 Theme Applied!', 
                                `${themeName} is now active! Your entire app has changed colors. Look around!`
                            );
                        });
                    },
                },
            ]
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <LinearGradient colors={[colors.background, colors.primary + '10']} style={StyleSheet.absoluteFill} />
            <SafeAreaView style={styles.safeArea}>
                {/* Banner Ad at Top */}
                <View style={styles.headerAdContainer}>
                    <BannerAd />
                </View>

                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={colors.text} />
                    </TouchableOpacity>
                    <Text style={[styles.appTitle, { color: colors.text }]}>Profile</Text>
                    <View style={{ width: 44 }} />
                </View>

                <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                    {/* XP Progress */}
                    <View style={styles.section}>
                        <XPProgressBar xp={gamification.xp} level={gamification.level} color={colors.primary} />
                    </View>

                    {/* Stats */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>Stats</Text>
                        <View style={styles.statsGrid}>
                            <View style={[styles.statCard, { backgroundColor: colors.card }]}>
                                <Ionicons name="trophy" size={32} color="#FFD700" />
                                <Text style={[styles.statValue, { color: colors.text }]}>{gamification.level}</Text>
                                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Level</Text>
                            </View>
                            <View style={[styles.statCard, { backgroundColor: colors.card }]}>
                                <Ionicons name="star" size={32} color="#FF9800" />
                                <Text style={[styles.statValue, { color: colors.text }]}>{gamification.xp}</Text>
                                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total XP</Text>
                            </View>
                        </View>
                    </View>

                    {/* Default Themes */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>Themes</Text>
                        <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
                            Choose your preferred theme
                        </Text>
                        <TouchableOpacity
                            style={[styles.themeCard, { backgroundColor: colors.card }]}
                            onPress={() => {
                                setTheme('light');
                                Alert.alert('Theme Applied! 🎨', 'Light theme is now active!');
                            }}
                        >
                            <LinearGradient
                                colors={['#FFFFFF', '#F5F5F5']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={[styles.themePreview, { borderWidth: 1, borderColor: '#E0E0E0' }]}
                            />
                            <View style={styles.themeInfo}>
                                <Text style={[styles.themeName, { color: colors.text }]}>☀️ Light</Text>
                                <Text style={[styles.themeLevel, { color: colors.textSecondary }]}>
                                    {theme === 'light' ? '✅ Active Now' : '✓ Tap to use'}
                                </Text>
                            </View>
                            {theme === 'light' && (
                                <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                            )}
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.themeCard, { backgroundColor: colors.card }]}
                            onPress={() => {
                                setTheme('dark');
                                Alert.alert('Theme Applied! 🎨', 'Dark theme is now active!');
                            }}
                        >
                            <LinearGradient
                                colors={['#1A1A1A', '#2D2D2D']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={styles.themePreview}
                            />
                            <View style={styles.themeInfo}>
                                <Text style={[styles.themeName, { color: colors.text }]}>🌙 Dark</Text>
                                <Text style={[styles.themeLevel, { color: colors.textSecondary }]}>
                                    {theme === 'dark' ? '✅ Active Now' : '✓ Tap to use'}
                                </Text>
                            </View>
                            {theme === 'dark' && (
                                <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                            )}
                        </TouchableOpacity>
                    </View>

                    {/* Unlockable Themes */}
                    <View style={styles.section}>
                        <Text style={[styles.sectionTitle, { color: colors.text }]}>Unlockable Themes</Text>
                        <Text style={[styles.sectionSubtitle, { color: colors.textSecondary }]}>
                            Level up to unlock new themes!
                        </Text>
                        {UNLOCKABLE_THEMES.map((themeItem) => {
                            const isUnlocked = currentLevel >= themeItem.requiredLevel || gamification.unlockedThemes.includes(themeItem.id);
                            const canUnlockByAd = !isUnlocked && currentLevel >= themeItem.requiredLevel - 1 && rewardedLoaded;
                            
                            return (
                                <TouchableOpacity
                                    key={themeItem.id}
                                    style={[
                                        styles.themeCard,
                                        { backgroundColor: colors.card },
                                        !isUnlocked && !canUnlockByAd && styles.themeCardLocked,
                                    ]}
                                    onPress={() => {
                                        if (isUnlocked) {
                                            if (theme !== themeItem.id) {
                                                setTheme(themeItem.id as ThemeType);
                                                Alert.alert('Theme Applied! 🎨', `${themeItem.name} is now active!`);
                                            }
                                        } else if (canUnlockByAd) {
                                            handleUnlockByAd(themeItem.id, themeItem.name);
                                        }
                                    }}
                                    disabled={!isUnlocked && !canUnlockByAd}
                                >
                                    <LinearGradient
                                        colors={[themeItem.colors.primary, themeItem.colors.secondary]}
                                        start={{ x: 0, y: 0 }}
                                        end={{ x: 1, y: 0 }}
                                        style={styles.themePreview}
                                    />
                                    <View style={styles.themeInfo}>
                                        <Text style={[styles.themeName, { color: colors.text }]}>
                                            {themeItem.name}
                                        </Text>
                                        <Text style={[styles.themeLevel, { color: colors.textSecondary }]}>
                                            {theme === themeItem.id
                                                ? '✅ Active Now'
                                                : isUnlocked 
                                                    ? '✓ Tap to use' 
                                                    : canUnlockByAd
                                                        ? '🎁 Watch ad to unlock'
                                                        : `🔒 Level ${themeItem.requiredLevel}`
                                            }
                                        </Text>
                                    </View>
                                    {theme === themeItem.id && (
                                        <Ionicons name="checkmark-circle" size={24} color={colors.success} />
                                    )}
                                    {theme !== themeItem.id && canUnlockByAd && (
                                        <Ionicons name="gift" size={24} color="#FFD700" />
                                    )}
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1 },
    safeArea: {
        flex: 1,
    },
    headerAdContainer: {
        paddingHorizontal: Spacing.md,
        paddingTop: Spacing.xs,
        backgroundColor: 'transparent',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingVertical: Spacing.md,
        minHeight: 56,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    appTitle: {
        fontSize: Typography.lg,
        fontWeight: '900',
        letterSpacing: -0.5,
    },
    scrollView: { flex: 1 },
    scrollContent: {
        paddingBottom: Spacing.xl,
    },
    section: {
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.xl,
    },
    sectionTitle: {
        fontSize: Typography.lg,
        fontWeight: '700',
        marginBottom: Spacing.xs,
    },
    sectionSubtitle: {
        fontSize: Typography.sm,
        marginBottom: Spacing.md,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: Spacing.md,
    },
    statCard: {
        flex: 1,
        padding: Spacing.lg,
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statValue: {
        fontSize: 28,
        fontWeight: '700',
        marginTop: Spacing.sm,
    },
    statLabel: {
        fontSize: Typography.sm,
        marginTop: Spacing.xs,
    },
    themeCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
        marginBottom: Spacing.md,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    themeCardLocked: {
        opacity: 0.5,
    },
    themePreview: {
        width: 50,
        height: 50,
        borderRadius: BorderRadius.md,
        marginRight: Spacing.md,
    },
    themeInfo: {
        flex: 1,
    },
    themeName: {
        fontSize: Typography.md,
        fontWeight: '600',
        marginBottom: Spacing.xs,
    },
    themeLevel: {
        fontSize: Typography.sm,
    },
});

