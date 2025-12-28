import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SectionList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BannerAd } from '../components/ads/BannerAd';
import { CustomizationModal } from '../components/CustomizationModal';
import { DailyChallengeCard } from '../components/DailyChallengeCard';
import { XPProgressBar } from '../components/XPProgressBar';
import { getCardColor } from '../constants/CardColors';
import { BorderRadius, Colors, Spacing, Typography } from '../constants/Colors';
import { getDailyChallenge } from '../constants/Gamification';
import { HABIT_CATEGORIES } from '../constants/HabitCategories';
import { getDailyQuote } from '../constants/MotivationalQuotes';
import { useHabit } from '../context/HabitContext';
import { useTheme } from '../context/ThemeContext';

export default function Home() {
    const { addHabit, gamification, habits } = useHabit();
    const { theme, setTheme, colors } = useTheme();
    const router = useRouter();

    const [modalVisible, setModalVisible] = useState(false);
    const [selectedTemplate, setSelectedTemplate] = useState({ name: '', color: '' });

    const today = new Date().toISOString().split('T')[0];
    const dailyChallenge = getDailyChallenge();
    const challengeKey = `${today}_${dailyChallenge.id}`;
    const isChallengeCompleted = gamification.completedChallenges[challengeKey] || false;

    // Calculate global index for colors across all categories
    const getGlobalIndex = (sectionIndex: number, itemIndex: number): number => {
        let globalIndex = 0;
        for (let i = 0; i < sectionIndex; i++) {
            globalIndex += HABIT_CATEGORIES[i].items.length;
        }
        return globalIndex + itemIndex;
    };

    const handleSelectHabit = async (habitName: string, cardColor: string, categoryTitle: string) => {
        // Check if habit already exists
        const existingHabit = habits.find(h => h.name.toLowerCase() === habitName.toLowerCase());
        if (existingHabit) {
            // Navigate to existing habit instead of creating duplicate
            router.push(`/(details)/${existingHabit.id}`);
            return;
        }
        
        // Create new habit from template
        const habitId = await addHabit(habitName, "Build consistency.", cardColor, 'star', null, false, categoryTitle);
        router.push(`/(details)/${habitId}`);
    };

    const handleCustomHabit = () => {
        setSelectedTemplate({ name: '', color: colors.primary });
        setModalVisible(true);
    };

    const handleSaveHabit = async (name: string, color: string, icon: string, reminderTime: string | null) => {
        // Check if a custom habit with this name already exists
        const existingCustom = habits.find(h => h.isCustom && h.name.toLowerCase() === name.toLowerCase());
        if (existingCustom) {
            setModalVisible(false);
            alert('A custom habit with this name already exists!');
            router.push(`/(details)/${existingCustom.id}`);
            return;
        }
        
        setModalVisible(false);
        // Pass isCustom=true for custom habits
        const habitId = await addHabit(name, "Build consistency.", color, icon, reminderTime, true);
        router.push(`/(details)/${habitId}`);
    };

    const toggleTheme = () => {
        // Only toggle between light and dark (default themes)
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    const renderHero = () => {
        const quote = getDailyQuote();
        const hour = new Date().getHours();

        // Personalized greetings based on time
        let greeting = "Good Morning";
        let subGreeting = "Ready to conquer the day?";
        if (hour >= 12 && hour < 17) {
            greeting = "Good Afternoon";
            subGreeting = "Keep the momentum going!";
        } else if (hour >= 17 && hour < 21) {
            greeting = "Good Evening";
            subGreeting = "Time to wind down soon.";
        } else if (hour >= 21 || hour < 5) {
            greeting = "Night Owl";
            subGreeting = "Rest is part of the work.";
        }

        return (
            <>
                <View style={styles.heroContainer}>
                    <LinearGradient
                        colors={[colors.primary, colors.secondary]}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.heroCard}
                    >
                        <View style={{ flex: 1 }}>
                            <Text style={styles.heroSubtitle}>{subGreeting}</Text>
                            <Text style={styles.heroTitle}>{greeting}, Achiever!</Text>
                            <View style={styles.quoteBox}>
                                <Text style={styles.quoteText}>"{quote.text}"</Text>
                                <Text style={styles.heroQuoteAuthor}>— {quote.author}</Text>
                            </View>
                        </View>
                    </LinearGradient>
                </View>

                {/* Gamification Section */}
                <View style={styles.gamificationContainer}>
                    <XPProgressBar xp={gamification.xp} level={gamification.level} color={colors.primary} />
                    <View style={{ height: Spacing.md }} />
                    <Text style={[styles.challengeHeader, { color: colors.text }]}>Today's Challenge</Text>
                    <DailyChallengeCard challenge={dailyChallenge} isCompleted={isChallengeCompleted} />
                </View>

                {/* Custom Habits Section */}
                {habits.filter(h => h.isCustom).length > 0 && (
                    <>
                        <View style={styles.sectionHeader}>
                            <Text style={[styles.sectionTitle, { color: '#FF6B6B' }]}>My Custom Habits</Text>
                        </View>
                        <View style={styles.gridContainer}>
                            {habits
                                .filter(h => h.isCustom)
                                .map((habit) => (
                                    <TouchableOpacity
                                        key={habit.id}
                                        style={[styles.habitCard, { backgroundColor: habit.color }]}
                                        onPress={() => router.push(`/(details)/${habit.id}`)}
                                        activeOpacity={0.7}
                                    >
                                        <Ionicons name={habit.icon as any} size={32} color="white" style={{ marginBottom: Spacing.sm }} />
                                        <Text style={styles.cardTitle} numberOfLines={2}>{habit.name}</Text>
                                        <View style={styles.cardFooter}>
                                            <Text style={styles.tapText}>Continue</Text>
                                            <Ionicons name="arrow-forward-circle" size={24} color="white" />
                                        </View>
                                    </TouchableOpacity>
                                ))
                            }
                        </View>
                    </>
                )}
            </>
        );
    };

    const renderSectionHeader = ({ section }: any) => (
        <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: section.color }]}>{section.title}</Text>
        </View>
    );

    // Render grid of habit cards for each section
    const renderSectionFooter = ({ section }: any) => {
        const sectionIndex = HABIT_CATEGORIES.findIndex(cat => cat.title === section.title);
        const startIndex = getGlobalIndex(sectionIndex, 0);

        return (
            <>
                <View style={styles.gridContainer}>
                    {section.data.map((item: string, index: number) => {
                        const cardColor = getCardColor(startIndex + index);
                        return (
                            <TouchableOpacity
                                key={item + index}
                                style={[styles.habitCard, { backgroundColor: cardColor }]}
                                onPress={() => handleSelectHabit(item, cardColor, section.title)}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.cardTitle} numberOfLines={3}>{item}</Text>
                                <View style={styles.cardFooter}>
                                    <Text style={styles.tapText}>Tap to start</Text>
                                    <Ionicons name="add-circle" size={24} color="white" />
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </View>
            </>
        );
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={[styles.appTitle, { color: colors.text }]}>One Habit</Text>
                    <View style={styles.headerRight}>
                        <TouchableOpacity onPress={() => router.push('/profile')} style={[styles.iconButton, { backgroundColor: colors.primary }]}>
                            <Ionicons name="person" size={20} color="white" />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={toggleTheme} style={[styles.iconButton, { backgroundColor: colors.card }]}>
                            <Ionicons
                                name={theme === 'dark' ? 'moon' : 'sunny'}
                                size={20}
                                color={colors.primary}
                            />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => router.push('/my-habits')} style={[styles.iconButton, { backgroundColor: colors.text }]}>
                            <Ionicons name="list" size={20} color={colors.card} />
                        </TouchableOpacity>
                    </View>
                </View>

                <SectionList
                    sections={HABIT_CATEGORIES.map(cat => ({ ...cat, data: cat.items }))}
                    keyExtractor={(item, index) => item + index}
                    renderItem={() => null} // We use renderSectionFooter for grid
                    renderSectionHeader={renderSectionHeader}
                    renderSectionFooter={renderSectionFooter}
                    ListHeaderComponent={renderHero}
                    stickySectionHeadersEnabled={false}
                    contentContainerStyle={styles.scrollContent}
                />
            </SafeAreaView>

            {/* Banner Ad at bottom */}
            <View style={styles.bannerAdContainer}>
                <BannerAd />
            </View>

            <TouchableOpacity
                style={[styles.fab, { backgroundColor: colors.primary }]}
                onPress={handleCustomHabit}
            >
                <Ionicons name="add" size={32} color="white" />
            </TouchableOpacity>

            <CustomizationModal
                visible={modalVisible}
                initialName={selectedTemplate.name}
                initialColor={selectedTemplate.color}
                onClose={() => setModalVisible(false)}
                onSave={handleSaveHabit}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    safeArea: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: Spacing.xl,
    },
    heroContainer: {
        padding: Spacing.lg,
        paddingBottom: Spacing.md,
    },
    gamificationContainer: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.lg,
    },
    challengeHeader: {
        fontSize: Typography.md,
        fontWeight: '700',
        marginBottom: Spacing.sm,
    },
    customHabitsContainer: {
        paddingHorizontal: Spacing.lg,
        paddingBottom: Spacing.lg,
    },
    heroCard: {
        borderRadius: BorderRadius.xxl,
        padding: Spacing.xl,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
        elevation: 10,
    },
    heroTitle: {
        fontSize: 28,
        fontWeight: '900',
        color: 'white',
        marginBottom: Spacing.md,
    },
    heroSubtitle: {
        fontSize: Typography.xs,
        color: 'rgba(255,255,255,0.85)',
        marginBottom: Spacing.xs,
        textTransform: 'uppercase',
        letterSpacing: 1.5,
        fontWeight: '700',
    },
    quoteBox: {
        backgroundColor: 'rgba(255,255,255,0.15)',
        padding: Spacing.md,
        borderRadius: BorderRadius.lg,
    },
    quoteText: {
        fontSize: Typography.sm,
        color: 'white',
        fontStyle: 'italic',
        lineHeight: 20,
    },
    heroQuoteAuthor: {
        fontSize: Typography.xs,
        color: 'rgba(255,255,255,0.8)',
        marginTop: Spacing.xs,
        textAlign: 'right',
        fontWeight: '600',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.xs,
        paddingBottom: Spacing.md,
    },
    appTitle: {
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: -1,
    },
    headerRight: {
        flexDirection: 'row',
        gap: Spacing.sm,
    },
    iconButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    sectionHeader: {
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.lg,
        paddingBottom: Spacing.sm,
    },
    sectionTitle: {
        fontSize: Typography.lg,
        fontWeight: '800',
        letterSpacing: -0.5,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: Spacing.lg,
        gap: Spacing.md,
        marginBottom: Spacing.lg,
    },
    habitCard: {
        width: '46%', // Adjust for 2 columns with gap
        aspectRatio: 1,
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 5,
    },
    cardTitle: {
        fontSize: Typography.sm,
        fontWeight: 'bold',
        color: 'white',
        lineHeight: 18,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    tapText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 10,
        fontWeight: '600',
    },
    fab: {
        position: 'absolute',
        bottom: Spacing.xl + 60, // Adjust for banner ad
        right: Spacing.xl,
        width: 64,
        height: 64,
        borderRadius: 32,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 12,
        elevation: 10,
    },
    adContainer: {
        paddingHorizontal: Spacing.lg,
        marginVertical: Spacing.sm,
    },
    bannerAdContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: Colors.background,
        borderTopWidth: 1,
        borderTopColor: Colors.border,
    },
});
