import { useEffect, useState } from 'react';
import { Alert } from 'react-native';
import { AdEventType, RewardedAd as GoogleRewardedAd, RewardedAdEventType } from 'react-native-google-mobile-ads';
import { AD_IDS, AD_REWARDS } from '../../constants/AdConfig';
import { useAdFrequency } from '../../context/AdFrequencyContext';

let rewardedAdInstance: GoogleRewardedAd | null = null;

const createRewardedAd = () => {
    const ad = GoogleRewardedAd.createForAdRequest(AD_IDS.REWARDED, {
        requestNonPersonalizedAdsOnly: false,
    });
    
    return ad;
};

export const useRewardedAd = () => {
    const [loaded, setLoaded] = useState(false);
    const [loading, setLoading] = useState(false);
    const { canShowRewarded, recordRewardedShown } = useAdFrequency();

    useEffect(() => {
        loadAd();

        return () => {
            // Cleanup
            if (rewardedAdInstance) {
                rewardedAdInstance = null;
            }
        };
    }, []);

    const loadAd = () => {
        if (loading || loaded) return;
        
        setLoading(true);
        
        if (!rewardedAdInstance) {
            rewardedAdInstance = createRewardedAd();
        }

        const unsubscribeLoaded = rewardedAdInstance.addAdEventListener(
            RewardedAdEventType.LOADED,
            () => {
                setLoaded(true);
                setLoading(false);
            }
        );

        const unsubscribeEarned = rewardedAdInstance.addAdEventListener(
            RewardedAdEventType.EARNED_REWARD,
            (reward: any) => {
                console.log('User earned reward:', reward);
            }
        );

        const unsubscribeClosed = rewardedAdInstance.addAdEventListener(
            AdEventType.CLOSED,
            () => {
                setLoaded(false);
                // Preload next ad
                rewardedAdInstance = null;
                setTimeout(loadAd, 1000);
            }
        );

        rewardedAdInstance.load();

        return () => {
            unsubscribeLoaded();
            unsubscribeEarned();
            unsubscribeClosed();
        };
    };

    const showRewardedAd = (onRewarded: () => void) => {
        if (!canShowRewarded()) {
            Alert.alert(
                'Daily Limit Reached',
                'You\'ve reached the maximum number of rewarded ads for today. Come back tomorrow!',
                [{ text: 'OK' }]
            );
            return;
        }

        if (!loaded || !rewardedAdInstance) {
            Alert.alert(
                'Ad Not Ready',
                'The ad is still loading. Please try again in a moment.',
                [{ text: 'OK' }]
            );
            return;
        }

        rewardedAdInstance.show();
        recordRewardedShown();
        
        // Call reward callback after ad is shown
        setTimeout(() => {
            onRewarded();
        }, 100);
    };

    return {
        loaded,
        showRewardedAd,
        rewardAmount: AD_REWARDS.REWARDED_VIDEO_XP,
    };
};

