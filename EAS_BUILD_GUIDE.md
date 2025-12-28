# 🚀 EAS Build Guide - OneHabit21

## ✅ Configuration Complete!
Both **AdMob** and **Notifications** are now properly configured for your development build.

---

## 📋 What's Configured:

### 1. **AdMob (Test IDs)** ✅
- Android: `ca-app-pub-3940256099942544~3347511713`
- iOS: `ca-app-pub-3940256099942544~1458002511`
- All ad types: Rewarded, Native, Banner, Interstitial

### 2. **Notifications** ✅
- Daily reminders for habits
- Streak warnings
- Android permissions: `POST_NOTIFICATIONS`, `SCHEDULE_EXACT_ALARM`, `RECEIVE_BOOT_COMPLETED`
- iOS background modes configured

---

## 🛠️ Build Commands

### **Step 1: Install EAS CLI (if not installed)**
```bash
npm install -g eas-cli
```

### **Step 2: Login to Expo**
```bash
eas login
```

### **Step 3: Build Development APK**
```bash
eas build --profile development --platform android
```

**What happens:**
- EAS builds your app in the cloud ☁️
- Takes 10-15 minutes for first build
- Downloads APK when done
- Install on your Android device

### **Step 4: Install the APK**
Once the build completes, EAS will give you a download link. Install the APK on your Android device.

### **Step 5: Start Development Server**
```bash
npx expo start --dev-client
```

Scan the QR code with your development build app.

---

## 🧪 Testing Both Features

### **Test AdMob:**
1. Navigate through the app
2. Check the **Home page** → See Banner ad at bottom + Native ad after 2nd category
3. Complete a habit → Get offered a Rewarded ad for +5 XP
4. Reach day 7/14/21 milestone → See Interstitial ad

### **Test Notifications:**
1. Go to **Habit Detail** page
2. Enable reminders and set a time
3. Wait for the notification (or change device time to test)
4. Check notification permission is granted

---

## 🔄 Switching to Real AdMob IDs

When ready to publish:

1. Open `constants/AdConfig.ts`
2. Change `USE_TEST_ADS = false`
3. Replace the placeholder IDs in `REAL_AD_IDS` with your actual AdMob IDs
4. Update `app.json` lines 13 and 25 with your real App IDs
5. Rebuild: `eas build --profile production --platform android`

---

## ⚠️ Important Notes

- **Development build** is required (Expo Go won't work)
- **First build** takes 10-15 minutes (cloud build)
- **Subsequent builds** are faster (~5-8 minutes)
- **Hot reload** works after initial install
- **Test ads** will show "Test Ad" label
- **Notifications** need device permission (will prompt on first launch)

---

## 🐛 Troubleshooting

### "Module not found: RNGoogleMobileAdsModule"
→ This means you're using Expo Go. Use the development build APK.

### Notifications not showing
→ Check Android Settings → Apps → OneHabit21 → Notifications → Enabled

### Ads not loading
→ Test ads may take 10-30 seconds on first load. Check internet connection.

---

## 📱 Quick Commands Reference

```bash
# Build for Android (Development)
eas build --profile development --platform android

# Build for Android (Production)
eas build --profile production --platform android

# Start dev server
npx expo start --dev-client

# Check build status
eas build:list

# Update app.json and rebuild native
npx expo prebuild --clean
```

---

**You're all set!** 🎉 Run the build command and test both features together!

