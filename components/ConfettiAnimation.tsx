import React, { useEffect } from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
    runOnJS,
    useAnimatedStyle,
    useSharedValue,
    withDelay,
    withTiming
} from 'react-native-reanimated';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');
const CONFETTI_COUNT = 40;
const COLORS = ['#FF4081', '#3F51B5', '#4CAF50', '#FFEB3B', '#FF5722', '#00BCD4'];

interface ConfettiPieceProps {
    index: number;
}

const ConfettiPiece: React.FC<ConfettiPieceProps> = ({ index }) => {
    const translateY = useSharedValue(-20);
    const translateX = useSharedValue(Math.random() * SCREEN_WIDTH);
    const rotate = useSharedValue(Math.random() * 360);
    const opacity = useSharedValue(1);

    const color = COLORS[index % COLORS.length];
    const size = Math.random() * 8 + 6;
    const isCircle = Math.random() > 0.5;

    useEffect(() => {
        const duration = Math.random() * 2000 + 1500;
        const delay = Math.random() * 1000;

        translateY.value = withDelay(delay, withTiming(SCREEN_HEIGHT + 20, { duration }));
        translateX.value = withDelay(delay, withTiming(translateX.value + (Math.random() * 100 - 50), { duration }));
        rotate.value = withDelay(delay, withTiming(rotate.value + 720, { duration }));
        opacity.value = withDelay(delay + duration - 500, withTiming(0, { duration: 500 }));
    }, []);

    const animatedStyle = useAnimatedStyle(() => ({
        transform: [
            { translateY: translateY.value },
            { translateX: translateX.value },
            { rotate: `${rotate.value}deg` }
        ],
        opacity: opacity.value,
    }));

    return (
        <Animated.View
            style={[
                styles.confetti,
                animatedStyle,
                {
                    backgroundColor: color,
                    width: size,
                    height: size,
                    borderRadius: isCircle ? size / 2 : 2
                }
            ]}
        />
    );
};

interface ConfettiAnimationProps {
    onAnimationComplete?: () => void;
}

export const ConfettiAnimation: React.FC<ConfettiAnimationProps> = ({ onAnimationComplete }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            if (onAnimationComplete) runOnJS(onAnimationComplete)();
        }, 3500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
            {Array.from({ length: CONFETTI_COUNT }).map((_, i) => (
                <ConfettiPiece key={i} index={i} />
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    confetti: {
        position: 'absolute',
        top: 0,
    },
});
