import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useMemo, useState } from 'react';
import { Alert, SectionList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BorderRadius, Colors, Spacing, Typography } from '../constants/Colors';
import { Habit, useHabit } from '../context/HabitContext';
import { shareProgress } from '../utils/SocialSharing';


export default function MyHabits() {
    const { habits, getStreak, getCompletionRate, deleteHabit } = useHabit();
    const router = useRouter();
    const [selectionMode, setSelectionMode] = useState(false);
    const [selectedHabits, setSelectedHabits] = useState<Set<string>>(new Set());

    // Reset selection when habits change (after deletion)
    useEffect(() => {
        if (selectionMode) {
            const validSelected = new Set(
                Array.from(selectedHabits).filter(id => habits.some(h => h.id === id))
            );
            if (validSelected.size !== selectedHabits.size) {
                setSelectedHabits(validSelected);
            }
        }
    }, [habits]);

    const handleShareProgress = () => {
        if (habits.length === 0) return;
        
        const totalStreak = habits.reduce((sum, h) => sum + getStreak(h.id), 0);
        const bestCompletion = Math.max(...habits.map(h => getCompletionRate(h.id)));
        
        shareProgress(habits.length, totalStreak, bestCompletion);
    };

    const toggleSelectionMode = () => {
        setSelectionMode(!selectionMode);
        setSelectedHabits(new Set());
    };

    const toggleHabitSelection = (habitId: string) => {
        const newSelected = new Set(selectedHabits);
        if (newSelected.has(habitId)) {
            newSelected.delete(habitId);
        } else {
            newSelected.add(habitId);
        }
        setSelectedHabits(newSelected);
    };

    const handleDeleteSelected = () => {
        if (selectedHabits.size === 0) return;

        Alert.alert(
            'Delete Habits',
            `Are you sure you want to delete ${selectedHabits.size} habit(s)? This action cannot be undone.`,
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        // Delete all selected habits at once
                        const habitsToDelete = Array.from(selectedHabits);
                        await deleteHabit(habitsToDelete);
                        
                        // Clear selection state
                        setSelectedHabits(new Set());
                        setSelectionMode(false);
                    },
                },
            ]
        );
    };

    const handleHabitPress = (item: Habit) => {
        if (selectionMode) {
            toggleHabitSelection(item.id);
        } else {
            router.push(`/(details)/${item.id}`);
        }
    };

    // Group habits by category
    const habitSections = useMemo(() => {
        const customHabits = habits.filter(h => h.isCustom);
        const templateHabits = habits.filter(h => !h.isCustom);

        // Group template habits by category
        const categoryMap = new Map<string, Habit[]>();
        templateHabits.forEach(habit => {
            const category = habit.category || 'Other';
            if (!categoryMap.has(category)) {
                categoryMap.set(category, []);
            }
            categoryMap.get(category)!.push(habit);
        });

        const sections = [];
        
        // Add custom habits section if exists
        if (customHabits.length > 0) {
            sections.push({
                title: 'Custom Habits',
                data: customHabits,
                color: '#FF6B6B',
            });
        }

        // Add category sections
        Array.from(categoryMap.entries()).forEach(([category, habits]) => {
            sections.push({
                title: category,
                data: habits,
                color: habits[0]?.color || Colors.primary,
            });
        });

        return sections;
    }, [habits]);

    const renderSectionHeader = ({ section }: any) => (
        <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: section.color }]}>{section.title}</Text>
            <Text style={styles.sectionCount}>{section.data.length} habit{section.data.length !== 1 ? 's' : ''}</Text>
        </View>
    );

    const renderSectionFooter = ({ section }: any) => (
        <View style={styles.gridContainer}>
            {section.data.map((item: Habit) => {
                const isSelected = selectedHabits.has(item.id);
                return (
                    <TouchableOpacity
                        key={item.id}
                        style={[
                            styles.habitCard,
                            { backgroundColor: item.color },
                            selectionMode && styles.habitCardSelectionMode,
                            isSelected && styles.habitCardSelected,
                        ]}
                        onPress={() => handleHabitPress(item)}
                        activeOpacity={0.9}
                    >
                        {selectionMode && (
                            <View style={styles.checkbox}>
                                <Ionicons
                                    name={isSelected ? 'checkbox' : 'square-outline'}
                                    size={24}
                                    color="white"
                                />
                            </View>
                        )}
                        <View style={styles.cardHeader}>
                            <Ionicons name={item.icon as any} size={16} color="rgba(255,255,255,0.6)" />
                            <Text style={styles.streakText}>{getStreak(item.id)} day streak</Text>
                        </View>
                        <Text style={styles.cardTitle} numberOfLines={3}>{item.name}</Text>
                        <View style={styles.cardFooter}>
                            <Text style={styles.tapText}>{selectionMode ? 'Select' : 'Tap to view'}</Text>
                            <Ionicons name="arrow-forward-circle" size={24} color="white" />
                        </View>
                    </TouchableOpacity>
                );
            })}
        </View>
    );

    return (
        <View style={styles.container}>
            <LinearGradient colors={[Colors.background, '#F0F4C3']} style={StyleSheet.absoluteFill} />
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Ionicons name="arrow-back" size={24} color={Colors.text} />
                    </TouchableOpacity>
                    <Text style={styles.appTitle}>
                        {selectionMode ? `${selectedHabits.size} Selected` : 'My Active Habits'}
                    </Text>
                    {!selectionMode ? (
                        <View style={styles.headerActions}>
                            <TouchableOpacity onPress={handleShareProgress} style={styles.deleteButton}>
                                <Ionicons name="share-outline" size={24} color={Colors.primary} />
                            </TouchableOpacity>
                            <TouchableOpacity onPress={toggleSelectionMode} style={styles.deleteButton}>
                                <Ionicons name="trash-outline" size={24} color={Colors.error} />
                            </TouchableOpacity>
                        </View>
                    ) : (
                        <View style={styles.headerActions}>
                            <TouchableOpacity onPress={toggleSelectionMode} style={styles.cancelButton}>
                                <Text style={styles.cancelText}>Cancel</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                onPress={handleDeleteSelected}
                                style={[
                                    styles.confirmDeleteButton,
                                    selectedHabits.size === 0 && styles.confirmDeleteButtonDisabled,
                                ]}
                                disabled={selectedHabits.size === 0}
                            >
                                <Ionicons name="trash" size={20} color="white" />
                            </TouchableOpacity>
                        </View>
                    )}
                </View>

                <SectionList
                    sections={habitSections}
                    renderItem={() => null}
                    renderSectionHeader={renderSectionHeader}
                    renderSectionFooter={renderSectionFooter}
                    keyExtractor={(item: Habit) => item.id}
                    contentContainerStyle={styles.listContent}
                    showsVerticalScrollIndicator={false}
                    stickySectionHeadersEnabled={false}
                    ListEmptyComponent={
                        <View style={styles.emptyState}>
                            <Ionicons name="leaf-outline" size={64} color={Colors.textSecondary} />
                            <Text style={styles.emptyText}>No active habits yet!</Text>
                            <TouchableOpacity onPress={() => router.back()}>
                                <Text style={styles.emptyActionText}>Browse habits to get started</Text>
                            </TouchableOpacity>
                        </View>
                    }
                />
            </SafeAreaView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: Colors.background },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.lg,
        paddingTop: Spacing.xs,
        paddingBottom: Spacing.md,
    },
    backButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    appTitle: {
        fontSize: Typography.lg,
        fontWeight: '900',
        color: Colors.text,
        letterSpacing: -0.5,
    },
    deleteButton: {
        width: 44,
        height: 44,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    cancelButton: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
    },
    cancelText: {
        color: Colors.textSecondary,
        fontSize: Typography.sm,
        fontWeight: '600',
    },
    confirmDeleteButton: {
        backgroundColor: Colors.error,
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: Colors.error,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 3,
    },
    confirmDeleteButtonDisabled: {
        backgroundColor: Colors.textSecondary,
        opacity: 0.5,
    },
    listContent: {
        paddingBottom: Spacing.xl,
        paddingTop: Spacing.md,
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
    sectionCount: {
        fontSize: Typography.sm,
        color: Colors.textSecondary,
        fontWeight: '600',
        marginTop: Spacing.xs,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: Spacing.lg,
        gap: Spacing.md,
        marginBottom: Spacing.lg,
    },
    habitCard: {
        width: '46%',
        aspectRatio: 1,
        borderRadius: BorderRadius.xl,
        padding: Spacing.lg,
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 10,
        elevation: 5,
        position: 'relative',
    },
    habitCardSelectionMode: {
        opacity: 0.8,
    },
    habitCardSelected: {
        opacity: 1,
        borderWidth: 3,
        borderColor: 'white',
        shadowColor: '#fff',
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 8,
    },
    checkbox: {
        position: 'absolute',
        top: Spacing.xs,
        right: Spacing.xs,
        zIndex: 10,
        backgroundColor: 'rgba(0,0,0,0.2)',
        borderRadius: BorderRadius.sm,
        padding: 2,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
    },
    streakText: {
        fontSize: 10,
        color: 'white',
        fontWeight: '600',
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
        fontSize: 10,
        color: 'rgba(255,255,255,0.8)',
    },
    emptyState: {
        padding: Spacing.xl,
        alignItems: 'center',
        marginTop: Spacing.xxl,
    },
    emptyText: {
        color: Colors.textSecondary,
        fontSize: Typography.lg,
        fontWeight: 'bold',
        textAlign: 'center',
        marginTop: Spacing.md,
    },
    emptyActionText: {
        color: Colors.primary,
        fontSize: Typography.md,
        marginTop: Spacing.sm,
        textAlign: 'center',
        fontWeight: '600',
    },
    nativeAdContainer: {
        width: '100%',
        paddingHorizontal: Spacing.lg,
        marginBottom: Spacing.md,
    },
});
