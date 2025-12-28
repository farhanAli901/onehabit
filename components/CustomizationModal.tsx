import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { BorderRadius, Colors, Spacing, Typography } from '../constants/Colors';

const PRESET_COLORS = [
    '#4CAF50', '#2196F3', '#FF9800', '#F44336', '#9C27B0',
    '#E91E63', '#00BCD4', '#009688', '#FFEB3B', '#795548',
    '#607D8B', '#3F51B5', '#FF5722', '#CDDC39', '#673AB7'
];

const PRESET_ICONS = [
    'water', 'walk', 'fitness', 'book', 'bed', 'sunny', 'moon',
    'journal', 'timer', 'bicycle', 'body', 'cafe', 'leaf',
    'heart', 'star', 'rocket', 'medal', 'trophy', 'flash',
    'skull', 'fast-food', 'wine', 'pulse', 'happy'
];

interface CustomizationModalProps {
    visible: boolean;
    initialName: string;
    initialColor: string;
    initialReminderTime?: string | null;
    onClose: () => void;
    onSave: (name: string, color: string, icon: string, reminderTime: string | null) => void;
}

export const CustomizationModal: React.FC<CustomizationModalProps> = ({
    visible,
    initialName,
    initialColor,
    initialReminderTime = "08:00",
    onClose,
    onSave
}) => {
    const [name, setName] = useState(initialName);
    const [color, setColor] = useState(initialColor);
    const [icon, setIcon] = useState('star');

    // Parse initial time and convert to 12-hour format
    const initialHours24 = initialReminderTime ? parseInt(initialReminderTime.split(':')[0]) : 8;
    const initialMins = initialReminderTime ? initialReminderTime.split(':')[1] : "00";
    const initialAmPm = initialHours24 >= 12 ? 'PM' : 'AM';
    const initialHours12 = initialHours24 === 0 ? 12 : initialHours24 > 12 ? initialHours24 - 12 : initialHours24;

    const [hours, setHours] = useState(initialHours12.toString());
    const [minutes, setMinutes] = useState(initialMins);
    const [ampm, setAmpm] = useState(initialAmPm);
    const [enableReminder, setEnableReminder] = useState(true);

    // Reset form when modal becomes visible
    useEffect(() => {
        if (visible) {
            setName(initialName);
            setColor(initialColor);
            setIcon('star');
            
            const hours24 = initialReminderTime ? parseInt(initialReminderTime.split(':')[0]) : 8;
            const mins = initialReminderTime ? initialReminderTime.split(':')[1] : "00";
            const amPm = hours24 >= 12 ? 'PM' : 'AM';
            const hours12 = hours24 === 0 ? 12 : hours24 > 12 ? hours24 - 12 : hours24;
            
            setHours(hours12.toString());
            setMinutes(mins);
            setAmpm(amPm);
            setEnableReminder(true);
        }
    }, [visible, initialName, initialColor, initialReminderTime]);

    const handleSave = () => {
        if (name.trim()) {
            let time = null;
            if (enableReminder) {
                // Convert 12-hour to 24-hour format
                let hours24 = parseInt(hours);
                if (ampm === 'AM' && hours24 === 12) hours24 = 0;
                if (ampm === 'PM' && hours24 !== 12) hours24 += 12;
                time = `${hours24.toString().padStart(2, '0')}:${minutes.padStart(2, '0')}`;
            }
            onSave(name, color, icon, time);
        }
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent={true}
            onRequestClose={onClose}
            statusBarTranslucent={true}
        >
            <View style={styles.modalOverlay}>
                <TouchableOpacity 
                    style={styles.modalBackdrop} 
                    activeOpacity={1} 
                    onPress={onClose}
                />
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.modalKeyboardAvoid}
                >
                    <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Customize Habit</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={24} color={Colors.text} />
                        </TouchableOpacity>
                    </View>

                    <ScrollView showsVerticalScrollIndicator={false}>
                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Habit Name</Text>
                            <TextInput
                                style={styles.input}
                                value={name}
                                onChangeText={setName}
                                placeholder="Enter habit name"
                                placeholderTextColor="#999"
                                maxLength={30}
                            />
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Pick a Color</Text>
                            <View style={styles.colorGrid}>
                                {PRESET_COLORS.map((c) => (
                                    <TouchableOpacity
                                        key={c}
                                        style={[
                                            styles.colorCircle,
                                            { backgroundColor: c },
                                            color === c && styles.selectedCircle
                                        ]}
                                        onPress={() => setColor(c)}
                                    >
                                        {color === c && (
                                            <Ionicons name="checkmark" size={16} color="white" />
                                        )}
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <View style={styles.section}>
                            <Text style={styles.sectionTitle}>Select an Icon</Text>
                            <View style={styles.iconGrid}>
                                {PRESET_ICONS.map((i) => (
                                    <TouchableOpacity
                                        key={i}
                                        style={[
                                            styles.iconBox,
                                            icon === i && { backgroundColor: color + '20', borderColor: color }
                                        ]}
                                        onPress={() => setIcon(i)}
                                    >
                                        <Ionicons
                                            name={i as any}
                                            size={24}
                                            color={icon === i ? color : '#999'}
                                        />
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <View style={styles.section}>
                            <View style={styles.row}>
                                <Text style={styles.sectionTitle}>Daily Reminder</Text>
                                <TouchableOpacity
                                    onPress={() => setEnableReminder(!enableReminder)}
                                    style={[styles.toggle, { backgroundColor: enableReminder ? color : '#DDD' }]}
                                >
                                    <View style={[styles.toggleCircle, { marginLeft: enableReminder ? 20 : 2 }]} />
                                </TouchableOpacity>
                            </View>

                            {enableReminder && (
                                <View style={styles.timePickerContainer}>
                                    <View style={styles.timeInputRow}>
                                        <TextInput
                                            style={styles.timeInput}
                                            value={hours}
                                            onChangeText={(val) => {
                                                const n = parseInt(val);
                                                if (val === '' || (n >= 1 && n <= 12)) setHours(val);
                                            }}
                                            keyboardType="number-pad"
                                            maxLength={2}
                                            placeholder="HH"
                                            placeholderTextColor="#999"
                                        />
                                        <Text style={styles.timeSeparator}>:</Text>
                                        <TextInput
                                            style={styles.timeInput}
                                            value={minutes}
                                            onChangeText={(val) => {
                                                const n = parseInt(val);
                                                if (val === '' || (n >= 0 && n <= 59)) setMinutes(val);
                                            }}
                                            keyboardType="number-pad"
                                            maxLength={2}
                                            placeholder="MM"
                                            placeholderTextColor="#999"
                                        />
                                        <View style={styles.ampmContainer}>
                                            <TouchableOpacity
                                                style={[
                                                    styles.ampmButton,
                                                    ampm === 'AM' && { backgroundColor: color }
                                                ]}
                                                onPress={() => setAmpm('AM')}
                                            >
                                                <Text style={[
                                                    styles.ampmText,
                                                    ampm === 'AM' && styles.ampmTextActive
                                                ]}>AM</Text>
                                            </TouchableOpacity>
                                            <TouchableOpacity
                                                style={[
                                                    styles.ampmButton,
                                                    ampm === 'PM' && { backgroundColor: color }
                                                ]}
                                                onPress={() => setAmpm('PM')}
                                            >
                                                <Text style={[
                                                    styles.ampmText,
                                                    ampm === 'PM' && styles.ampmTextActive
                                                ]}>PM</Text>
                                            </TouchableOpacity>
                                        </View>
                                    </View>
                                    <Text style={styles.timeHint}>Set a time to get nudged daily.</Text>
                                </View>
                            )}
                        </View>
                    </ScrollView>

                    <TouchableOpacity
                        style={[styles.saveBtn, { backgroundColor: color }]}
                        onPress={handleSave}
                    >
                        <Text style={styles.saveBtnText}>Save & Start</Text>
                    </TouchableOpacity>
                </View>
                </KeyboardAvoidingView>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.7)',
        justifyContent: 'flex-end',
    },
    modalBackdrop: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'transparent',
    },
    modalKeyboardAvoid: {
        justifyContent: 'flex-end',
        flex: 1,
    },
    modalContent: {
        backgroundColor: 'white',
        borderTopLeftRadius: BorderRadius.xxl,
        borderTopRightRadius: BorderRadius.xxl,
        padding: Spacing.xl,
        maxHeight: '85%',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    title: {
        fontSize: Typography.xl,
        fontWeight: 'bold',
        color: Colors.text,
    },
    section: {
        marginBottom: Spacing.xl,
    },
    sectionTitle: {
        fontSize: Typography.md,
        fontWeight: '600',
        color: Colors.textSecondary,
        marginBottom: Spacing.md,
    },
    input: {
        backgroundColor: '#F5F5F5',
        borderRadius: BorderRadius.md,
        padding: Spacing.md,
        fontSize: Typography.md,
        color: Colors.text,
    },
    colorGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.md,
    },
    colorCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    selectedCircle: {
        borderWidth: 2,
        borderColor: '#333',
    },
    iconGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: Spacing.sm,
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: BorderRadius.md,
        borderWidth: 1,
        borderColor: '#EEE',
        justifyContent: 'center',
        alignItems: 'center',
    },
    saveBtn: {
        paddingVertical: Spacing.lg,
        borderRadius: BorderRadius.xl,
        alignItems: 'center',
        marginTop: Spacing.xl,
        marginBottom: Spacing.md,
    },
    saveBtnText: {
        color: 'white',
        fontSize: Typography.md,
        fontWeight: 'bold',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    toggle: {
        width: 44,
        height: 24,
        borderRadius: 12,
        padding: 2,
        justifyContent: 'center',
    },
    toggleCircle: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: 'white',
    },
    timePickerContainer: {
        marginTop: Spacing.sm,
        padding: Spacing.md,
        backgroundColor: '#F9F9F9',
        borderRadius: BorderRadius.lg,
        alignItems: 'center',
    },
    timeInputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: Spacing.sm,
    },
    timeInput: {
        width: 60,
        height: 50,
        backgroundColor: 'white',
        borderRadius: BorderRadius.md,
        textAlign: 'center',
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.text,
        borderWidth: 1,
        borderColor: '#EEE',
    },
    timeSeparator: {
        fontSize: 24,
        fontWeight: 'bold',
        color: Colors.textSecondary,
    },
    timeHint: {
        marginTop: Spacing.xs,
        fontSize: 12,
        color: Colors.textSecondary,
    },
    ampmContainer: {
        flexDirection: 'column',
        gap: 4,
        marginLeft: Spacing.sm,
    },
    ampmButton: {
        width: 45,
        height: 23,
        backgroundColor: '#EEE',
        borderRadius: BorderRadius.sm,
        justifyContent: 'center',
        alignItems: 'center',
    },
    ampmText: {
        fontSize: 12,
        fontWeight: '600',
        color: Colors.textSecondary,
    },
    ampmTextActive: {
        color: 'white',
    },
});
