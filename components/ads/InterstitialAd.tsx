import { useEffect, useState } from 'react';
import { AdEventType, InterstitialAd as GoogleInterstitialAd } from 'react-native-google-mobile-ads';
import { AD_IDS } from '../../constants/AdConfig';
import { useAdFrequency } from '../../context/AdFrequencyContext';

let interstitialAdInstance: GoogleInterstitialAd | null = null;

const createInterstitialAd = () => {
    const ad = GoogleInterstitialAd.createForAdRequest(AD_IDS.INTERSTITIAL, {
        requestNonPersonalizedAdsOnly: false,
    });
    
    return ad;
};

export const useInterstitialAd = () => {
    const [loaded, setLoaded] = useState(false);
    const [loading, setLoading] = useState(false);
    const { canShowInterstitial, recordInterstitialShown } = useAdFrequency();

    useEffect(() => {
        loadAd();

        return () => {
            // Cleanup
            if (interstitialAdInstance) {
                interstitialAdInstance = null;
            }
        };
    }, []);

    const loadAd = () => {
        if (loading || loaded) return;
        
        setLoading(true);
        
        if (!interstitialAdInstance) {
            interstitialAdInstance = createInterstitialAd();
        }

        const unsubscribeLoaded = interstitialAdInstance.addAdEventListener(
            AdEventType.LOADED,
            () => {
                setLoaded(true);
                setLoading(false);
            }
        );

        const unsubscribeClosed = interstitialAdInstance.addAdEventListener(
            AdEventType.CLOSED,
            () => {
                setLoaded(false);
                // Preload next ad
                interstitialAdInstance = null;
                setTimeout(loadAd, 1000);
            }
        );

        interstitialAdInstance.load();

        return () => {
            unsubscribeLoaded();
            unsubscribeClosed();
        };
    };

    const showInterstitialAd = (onClosed?: () => void) => {
        if (!canShowInterstitial()) {
            console.log('Interstitial ad frequency limit reached');
            if (onClosed) onClosed();
            return;
        }

        if (!loaded || !interstitialAdInstance) {
            console.log('Interstitial ad not ready');
            if (onClosed) onClosed();
            return;
        }

        interstitialAdInstance.show();
        recordInterstitialShown();
        
        if (onClosed) {
            setTimeout(onClosed, 100);
        }
    };

    return {
        loaded,
        showInterstitialAd,
    };
};

