/**
 * AdMob Configuration
 * 
 * TO SWITCH TO REAL ADS:
 * 1. Go to https://apps.admob.com/
 * 2. Copy your real Ad Unit IDs
 * 3. Replace the IDs below (keep the same format)
 * 4. Set USE_TEST_ADS to false
 */

// Set to false when using real ads
export const USE_TEST_ADS = false; // LIVE - Using real ads

// Test Ad Unit IDs (Google's official test IDs)
const TEST_AD_IDS = {
    APP_ID: 'ca-app-pub-3940256099942544~3347511713', // Test App ID
    REWARDED: 'ca-app-pub-3940256099942544/5224354917',
    NATIVE: 'ca-app-pub-3940256099942544/2247696110',
    BANNER: 'ca-app-pub-3940256099942544/6300978111',
    INTERSTITIAL: 'ca-app-pub-3940256099942544/1033173712',
};

// Real Ad Unit IDs - ONE HABIT PRODUCTION
const REAL_AD_IDS = {
    APP_ID: 'ca-app-pub-6275488720466984~1192213962',
    BANNER: 'ca-app-pub-6275488720466984/6124976446',
    INTERSTITIAL: 'ca-app-pub-6275488720466984/2018210479',
    REWARDED: 'ca-app-pub-6275488720466984/7869302950',
    NATIVE: 'ca-app-pub-6275488720466984/3491074241',
};

// Export the correct IDs based on USE_TEST_ADS flag
export const AD_IDS = USE_TEST_ADS ? TEST_AD_IDS : REAL_AD_IDS;

// Frequency Caps
export const AD_FREQUENCY_CAPS = {
    INTERSTITIAL_PER_SESSION: 1,
    INTERSTITIAL_PER_DAY: 3,
    REWARDED_PER_DAY: 5,
};

// Rewards
export const AD_REWARDS = {
    REWARDED_VIDEO_XP: 5, // Bonus XP for watching rewarded video
};

