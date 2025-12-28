import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { BannerAdSize, BannerAd as GoogleBannerAd } from 'react-native-google-mobile-ads';
import { AD_IDS } from '../../constants/AdConfig';

interface BannerAdProps {
    size?: BannerAdSize;
}

export const BannerAd: React.FC<BannerAdProps> = ({ size = BannerAdSize.BANNER }) => {
    const [adLoaded, setAdLoaded] = useState(false);

    return (
        <View style={[styles.container, !adLoaded && styles.hidden]}>
            <GoogleBannerAd
                unitId={AD_IDS.BANNER}
                size={size}
                requestOptions={{
                    requestNonPersonalizedAdsOnly: false,
                }}
                onAdLoaded={() => setAdLoaded(true)}
                onAdFailedToLoad={(error) => {
                    console.log('Banner ad failed to load:', error);
                    setAdLoaded(false);
                }}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 8,
        overflow: 'hidden',
    },
    hidden: {
        height: 0,
        paddingVertical: 0,
    },
});

