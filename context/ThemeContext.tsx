import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { useColorScheme } from 'react-native';

export type ThemeType = 'light' | 'dark' | 'vibrant' | 'ocean' | 'sunset' | 'forest' | 'royal' | 'neon' | 'gold';

interface ThemeContextType {
    theme: ThemeType;
    setTheme: (theme: ThemeType) => void;
    colors: typeof LightColors;
}

const LightColors = {
    primary: '#4CAF50',
    secondary: '#2E7D32',
    background: '#F9FAF7',
    card: '#FFFFFF',
    text: '#263238',
    textSecondary: '#607D8B',
    border: '#E0E0E0',
    success: '#4CAF50',
    error: '#D32F2F',
    isDark: false,
};

const DarkColors = {
    primary: '#81C784',
    secondary: '#A5D6A7',
    background: '#121212',
    card: '#1E1E1E',
    text: '#FFFFFF',
    textSecondary: '#B0BEC5',
    border: '#333333',
    success: '#81C784',
    error: '#EF5350',
    isDark: true,
};

const VibrantColors = {
    primary: '#673AB7',
    secondary: '#9C27B0',
    background: '#F3E5F5',
    card: '#FFFFFF',
    text: '#4A148C',
    textSecondary: '#7B1FA2',
    border: '#E1BEE7',
    success: '#673AB7',
    error: '#D81B60',
    isDark: false,
};

const OceanColors = {
    primary: '#0288D1',
    secondary: '#01579B',
    background: '#E1F5FE',
    card: '#FFFFFF',
    text: '#01579B',
    textSecondary: '#0277BD',
    border: '#B3E5FC',
    success: '#0288D1',
    error: '#D32F2F',
    isDark: false,
};

const SunsetColors = {
    primary: '#FF6F00',
    secondary: '#E65100',
    background: '#FFF3E0',
    card: '#FFFFFF',
    text: '#E65100',
    textSecondary: '#F57C00',
    border: '#FFE0B2',
    success: '#FF6F00',
    error: '#D32F2F',
    isDark: false,
};

const ForestColors = {
    primary: '#2E7D32',
    secondary: '#1B5E20',
    background: '#E8F5E9',
    card: '#FFFFFF',
    text: '#1B5E20',
    textSecondary: '#388E3C',
    border: '#C8E6C9',
    success: '#2E7D32',
    error: '#D32F2F',
    isDark: false,
};

const RoyalColors = {
    primary: '#6A1B9A',
    secondary: '#4A148C',
    background: '#F3E5F5',
    card: '#FFFFFF',
    text: '#4A148C',
    textSecondary: '#7B1FA2',
    border: '#E1BEE7',
    success: '#6A1B9A',
    error: '#D32F2F',
    isDark: false,
};

const NeonColors = {
    primary: '#E91E63',
    secondary: '#C2185B',
    background: '#FCE4EC',
    card: '#FFFFFF',
    text: '#880E4F',
    textSecondary: '#C2185B',
    border: '#F8BBD0',
    success: '#E91E63',
    error: '#D32F2F',
    isDark: false,
};

const GoldColors = {
    primary: '#F9A825',
    secondary: '#F57F17',
    background: '#FFFDE7',
    card: '#FFFFFF',
    text: '#F57F17',
    textSecondary: '#FBC02D',
    border: '#FFF9C4',
    success: '#F9A825',
    error: '#D32F2F',
    isDark: false,
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const systemColorScheme = useColorScheme();
    const [theme, setThemeState] = useState<ThemeType>('light');

    useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        const savedTheme = await AsyncStorage.getItem('app_theme');
        if (savedTheme) {
            setThemeState(savedTheme as ThemeType);
        } else if (systemColorScheme === 'dark') {
            setThemeState('dark');
        }
    };

    const setTheme = async (newTheme: ThemeType) => {
        setThemeState(newTheme);
        await AsyncStorage.getItem('app_theme');
        await AsyncStorage.setItem('app_theme', newTheme);
    };

    const getColors = () => {
        switch (theme) {
            case 'dark': return DarkColors;
            case 'vibrant': return VibrantColors;
            case 'ocean': return OceanColors;
            case 'sunset': return SunsetColors;
            case 'forest': return ForestColors;
            case 'royal': return RoyalColors;
            case 'neon': return NeonColors;
            case 'gold': return GoldColors;
            default: return LightColors;
        }
    };

    return (
        <ThemeContext.Provider value={{ theme, setTheme, colors: getColors() }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) throw new Error('useTheme must be used within ThemeProvider');
    return context;
};
