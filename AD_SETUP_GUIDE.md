# 🎯 AdMob Setup Guide - OneHabit21

## ✅ What's Been Implemented

### Ad Placements (Exactly as Requested):

1. **Home Page:**
   - ✅ Banner ad at bottom
   - ✅ Native ad after 2nd habit category

2. **Habit Detail Page:**
   - ✅ Rewarded video offer after check-in (+5 Bonus XP)
   - ✅ Interstitial ad on milestones (7, 14, 21 days)

3. **My Habits Page:**
   - ✅ Native ad after every 6 habits

4. **Profile Page:**
   - ✅ Rewarded ad to unlock themes 1 level early

### Frequency Caps (Implemented):
- ✅ Interstitials: Max 1 per session, 3 per day
- ✅ Rewarded: Max 5 per day
- ✅ Native/Banner: Always visible

---

## 🔧 Next Steps

### 1. Build the App

Since AdMob is a native module, you need to rebuild:

```bash
# For Android
npx expo run:android

# For iOS (if testing on iOS)
npx expo run:ios
```

**Note:** `expo start` won't work for AdMob - you MUST use `expo run:android` or `expo run:ios`

---

### 2. Test with Test Ads (Current Setup)

The app is currently using **Google's official test ad IDs**. You can test everything now!

**What you'll see:**
- Real ads will display
- They say "Test Ad" in the corner
- NO real money will be generated
- Perfect for testing

---

### 3. Switch to Real Ads (When Ready)

**Step 1:** Go to https://apps.admob.com/

**Step 2:** Create 4 Ad Units:
1. Banner
2. Native
3. Rewarded Video
4. Interstitial

**Step 3:** Open `constants/AdConfig.ts`

**Step 4:** Replace ONLY these IDs in the `REAL_AD_IDS` section:

```typescript
const REAL_AD_IDS = {
    APP_ID: 'ca-app-pub-YOUR_APP_ID~XXXXXXXXXX',
    REWARDED: 'ca-app-pub-YOUR_REWARDED_ID/XXXXXXXXXX',
    NATIVE: 'ca-app-pub-YOUR_NATIVE_ID/XXXXXXXXXX',
    BANNER: 'ca-app-pub-YOUR_BANNER_ID/XXXXXXXXXX',
    INTERSTITIAL: 'ca-app-pub-YOUR_INTERSTITIAL_ID/XXXXXXXXXX',
};
```

**Step 5:** Change `USE_TEST_ADS` to `false`:

```typescript
export const USE_TEST_ADS = false; // Switch to real ads
```

**Step 6:** Rebuild the app

---

## 📊 Expected Revenue (Your Target Markets)

### With Real Ads:
- **1,000 DAU:** $5-$15/day
- **10,000 DAU:** $50-$150/day
- **100,000 DAU:** $500-$1,500/day

### Ad Performance by Type:
- **Rewarded Video:** $10-$40 CPM (Best!)
- **Interstitial:** $5-$15 CPM
- **Native:** $2-$8 CPM
- **Banner:** $0.50-$2 CPM

---

## 🎮 How Ads Work in Your App

### 1. Home Page
- Banner ad sticks to bottom
- Native ad appears naturally between habit categories
- **User Experience:** Non-intrusive, looks native

### 2. Habit Detail (Check-in Page)
**After user checks in:**
- Golden banner appears: "Watch Ad for +5 Bonus XP! 🎁"
- User can tap to watch rewarded video
- User gets bonus XP after watching
- User can dismiss if they don't want to watch

**On Milestones (7/14/21 days):**
- Interstitial ad shows automatically (5 seconds, skippable)
- Only once per milestone
- Max 3 per day across all habits
- After ad, user sees share prompt

### 3. My Habits Page
- Native ads blend with habit cards
- Appear after every 6 habits
- Look like content, not ads

### 4. Profile Page
**Theme Unlocking:**
- Themes normally unlock at Level 3, 5, 7, 10, 15, 20
- If user is 1 level away (e.g., Level 2 for Level 3 theme)
- Shows "🎁 Watch ad to unlock" option
- User watches rewarded video → Theme unlocks early
- Premium feel, zero annoyance

---

## 🚀 Testing Checklist

Before switching to real ads, test these:

- [ ] Home page banner ad shows
- [ ] Home page native ad appears after 2nd category
- [ ] After check-in, rewarded ad offer appears
- [ ] Can watch rewarded ad and get +5 XP
- [ ] Can dismiss rewarded ad offer
- [ ] Interstitial shows on 7-day milestone
- [ ] Interstitial shows on 14-day milestone
- [ ] Interstitial shows on 21-day milestone
- [ ] Interstitial limited to 1 per session
- [ ] My Habits shows native ad after 6 habits
- [ ] Profile shows "watch ad" for themes 1 level away
- [ ] Can unlock theme early by watching ad

---

## ⚠️ Important Notes

### Frequency Caps
- Managed automatically by `AdFrequencyContext`
- Stored in AsyncStorage
- Resets daily
- Session resets on app restart

### Ad Loading
- Ads preload in background
- If ad not loaded yet, app works normally
- Next ad preloads after current ad closes

### Production Tips
1. **Don't click your own ads** - Google will ban you
2. **Test on real devices** - Emulators sometimes don't load ads
3. **Monitor AdMob dashboard** - Check fill rates, CPM
4. **A/B test ad placements** - Try different positions
5. **Respect users** - Don't overdo ads

---

## 🎯 Revenue Optimization Tips

1. **Focus on Rewarded Ads** - Highest CPM, users choose to watch
2. **Interstitials on Wins** - Only show when user is happy (milestones)
3. **Native Ads** - Blend with content, less annoying
4. **Offer "Remove Ads" IAP** - $2.99/month = recurring revenue
5. **Track Metrics** - Monitor which ads perform best

---

## 📁 File Structure

```
constants/
  └── AdConfig.ts              ← Change IDs here

context/
  └── AdFrequencyContext.tsx   ← Frequency cap logic

components/ads/
  ├── BannerAd.tsx            ← Banner component
  ├── NativeAd.tsx            ← Native component  
  ├── RewardedAd.tsx          ← Rewarded hook
  └── InterstitialAd.tsx      ← Interstitial hook

app/
  ├── _layout.tsx             ← AdMob initialization
  ├── home.tsx                ← Banner + Native
  ├── (details)/[id].tsx      ← Rewarded + Interstitial
  ├── my-habits.tsx           ← Native ads
  └── profile.tsx             ← Rewarded for themes
```

---

## 🆘 Troubleshooting

### Ads not showing?
1. Make sure you ran `expo run:android` (not `expo start`)
2. Test on real device (not emulator)
3. Check internet connection
4. Wait 30-60 seconds for ads to load

### "Ad failed to load" error?
- Normal during development
- Test ads sometimes don't load
- Will work better in production with real ads

### Revenue lower than expected?
- Takes time to optimize
- Fill rates vary by country
- Test different ad placements
- Add mediation (Facebook, Unity) later

---

## 🎉 You're All Set!

Run `npx expo run:android` and test all the ads!

When happy with testing, switch to real ad IDs in `constants/AdConfig.ts`

**Questions? Everything is configured and ready to go!** 🚀

