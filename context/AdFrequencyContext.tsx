import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { AD_FREQUENCY_CAPS } from '../constants/AdConfig';

interface AdFrequencyData {
    lastInterstitialDate: string;
    interstitialCountToday: number;
    interstitialCountSession: number;
    lastRewardedDate: string;
    rewardedCountToday: number;
}

interface AdFrequencyContextType {
    canShowInterstitial: () => boolean;
    recordInterstitialShown: () => void;
    canShowRewarded: () => boolean;
    recordRewardedShown: () => void;
}

const AdFrequencyContext = createContext<AdFrequencyContextType | undefined>(undefined);

const STORAGE_KEY = '@ad_frequency_data';

export const AdFrequencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [adData, setAdData] = useState<AdFrequencyData>({
        lastInterstitialDate: '',
        interstitialCountToday: 0,
        interstitialCountSession: 0,
        lastRewardedDate: '',
        rewardedCountToday: 0,
    });

    useEffect(() => {
        loadAdData();
    }, []);

    const loadAdData = async () => {
        try {
            const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
            if (jsonValue != null) {
                const data = JSON.parse(jsonValue);
                const today = new Date().toISOString().split('T')[0];

                // Reset counts if it's a new day
                if (data.lastInterstitialDate !== today) {
                    data.interstitialCountToday = 0;
                }
                if (data.lastRewardedDate !== today) {
                    data.rewardedCountToday = 0;
                }

                setAdData(data);
            }
        } catch (e) {
            console.error('Failed to load ad frequency data', e);
        }
    };

    const saveAdData = async (newData: AdFrequencyData) => {
        try {
            const jsonValue = JSON.stringify(newData);
            await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
            setAdData(newData);
        } catch (e) {
            console.error('Failed to save ad frequency data', e);
        }
    };

    const canShowInterstitial = (): boolean => {
        const today = new Date().toISOString().split('T')[0];
        
        // Check session limit
        if (adData.interstitialCountSession >= AD_FREQUENCY_CAPS.INTERSTITIAL_PER_SESSION) {
            return false;
        }

        // Check daily limit
        if (adData.lastInterstitialDate === today && 
            adData.interstitialCountToday >= AD_FREQUENCY_CAPS.INTERSTITIAL_PER_DAY) {
            return false;
        }

        return true;
    };

    const recordInterstitialShown = () => {
        const today = new Date().toISOString().split('T')[0];
        const newData = {
            ...adData,
            lastInterstitialDate: today,
            interstitialCountToday: adData.lastInterstitialDate === today 
                ? adData.interstitialCountToday + 1 
                : 1,
            interstitialCountSession: adData.interstitialCountSession + 1,
        };
        saveAdData(newData);
    };

    const canShowRewarded = (): boolean => {
        const today = new Date().toISOString().split('T')[0];
        
        if (adData.lastRewardedDate === today && 
            adData.rewardedCountToday >= AD_FREQUENCY_CAPS.REWARDED_PER_DAY) {
            return false;
        }

        return true;
    };

    const recordRewardedShown = () => {
        const today = new Date().toISOString().split('T')[0];
        const newData = {
            ...adData,
            lastRewardedDate: today,
            rewardedCountToday: adData.lastRewardedDate === today 
                ? adData.rewardedCountToday + 1 
                : 1,
        };
        saveAdData(newData);
    };

    return (
        <AdFrequencyContext.Provider
            value={{
                canShowInterstitial,
                recordInterstitialShown,
                canShowRewarded,
                recordRewardedShown,
            }}
        >
            {children}
        </AdFrequencyContext.Provider>
    );
};

export const useAdFrequency = () => {
    const context = useContext(AdFrequencyContext);
    if (context === undefined) {
        throw new Error('useAdFrequency must be used within AdFrequencyProvider');
    }
    return context;
};

