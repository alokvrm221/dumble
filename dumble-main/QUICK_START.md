# 🚀 Quick Start Guide - Dumble Dating App

## Installation & Setup

### 1. Install Dependencies
```bash
cd dumble-main
npm install
```

### 2. Start the Development Server
```bash
npm start
```

### 3. Run on Device/Emulator

#### Option A: Use Expo Go (Recommended)
1. Install **Expo Go** from Google Play Store
2. Scan the QR code from terminal
3. App will load on your phone

#### Option B: Android Emulator
```bash
npm run android
```

## 📱 How to Test the App

### Login Flow
1. **Enter Phone Number**: Type any 10-digit number (e.g., `9876543210`)
2. **Click "Send OTP"**
3. **Enter OTP**: Type `1234` (static demo OTP)
4. **Click "Verify & Continue"**

### Onboarding Flow

#### Step 1: Basic Information
- **First Name**: John
- **Last Name**: Doe
- **Email**: john.doe@example.com
- **Date of Birth**: 1995-05-15
- **Gender**: Select any option
- **Interested In**: Select one or more
- Click **Continue**

#### Step 2: Interests (Select at least 3)
- Use search bar to find interests
- Click category chips to filter
- Select at least 3 interests
- Click **Continue**

#### Step 3: Profile Details
- **Bio**: Write something about yourself (max 500 chars)
- **Occupation**: Software Engineer
- **Education**: MIT (optional)
- **Height**: 175 (optional)
- **Dating Intention**: Select your preference
- Click **Continue**

## 🎨 Features to Try

### Phone Login Screen
- ✅ Phone number validation
- ✅ OTP input with 4 boxes
- ✅ Beautiful gradient header
- ✅ Error handling
- ✅ Loading states

### Interests Screen
- ✅ Search interests by name
- ✅ Filter by 9 categories with emojis
- ✅ Multi-select with visual feedback
- ✅ Selection counter
- ✅ Minimum 3 interests validation

### Profile Details
- ✅ Character counter for bio (500 max)
- ✅ Optional fields
- ✅ Dating intention cards
- ✅ Form validation

## 🔧 Configuration

### Change API URL
Edit `src/services/api.ts`:
```typescript
const API_BASE_URL = 'http://localhost:5000/api/v1';
// Change to your backend URL
```

### Change Static OTP
Edit `src/services/api.ts` in `verifyOTP()`:
```typescript
if (otp === '1234') { // Change '1234' to your OTP
```

## 📂 Project Structure

```
dumble-main/
├── src/
│   ├── screens/
│   │   ├── auth/
│   │   │   └── PhoneLoginScreen.tsx
│   │   └── onboarding/
│   │       ├── BasicInfoScreen.tsx
│   │       ├── InterestsScreen.tsx
│   │       ├── ProfileDetailsScreen.tsx
│   │       └── OnboardingFlow.tsx
│   ├── store/
│   │   ├── useAuthStore.ts
│   │   └── useUserStore.ts
│   ├── services/
│   │   └── api.ts
│   └── navigation/
│       └── RootNavigator.tsx
├── package.json
└── README.md
```

## 🐛 Troubleshooting

### Problem: Dependencies not installed
```bash
npm install
```

### Problem: Metro bundler cache issues
```bash
npm start -- --clear
```

### Problem: Android emulator not starting
See the emulator fix guide in the main README

### Problem: "Cannot find module"
```bash
rm -rf node_modules
npm install
```

## 🎯 What's Next?

After completing onboarding, you'll see:
- ✅ Main app with bottom tabs
- ✅ Swipe screen
- ✅ Matches screen
- ✅ Messages screen
- ✅ Profile screen

## 📝 Test Accounts

### Demo User 1
- Phone: 9876543210
- OTP: 1234

### Demo User 2
- Phone: 9999999999
- OTP: 1234

## 🎨 UI Theme

### Colors
- **Primary**: #FFC629 (Yellow)
- **Gradient**: #FFC629 → #FF9500
- **Background**: #FFFFFF
- **Text**: #1E1E1E

### Fonts
- **Headers**: Bold, 28px
- **Body**: Regular, 16px
- **Buttons**: Bold, 16px

## 📱 Supported Platforms

- ✅ Android
- ✅ iOS
- ✅ Web (limited support)

## 🔐 Security Notes

⚠️ **Important**: This is a demo implementation with:
- Static OTP (1234)
- Mock authentication
- No real backend validation

For production:
1. Implement real OTP service (Twilio, Firebase)
2. Add proper authentication
3. Secure token storage
4. Add rate limiting
5. Implement proper password handling

## 📚 Documentation

- **Full API Docs**: See `API_DOCUMENTATION.md`
- **Implementation Details**: See `AUTH_ONBOARDING_README.md`
- **React Navigation**: https://reactnavigation.org/
- **Expo Docs**: https://docs.expo.dev/

## 💡 Tips

1. **Use Expo Go** for fastest development
2. **Hot reload** works automatically
3. **Shake device** to open dev menu
4. **Check terminal** for errors
5. **Use Chrome DevTools** for debugging

## 🎉 Success!

If you see the login screen with a yellow gradient header and "Dumble" logo, you're all set! 

Happy coding! 💛

---

**Need help?** Check the troubleshooting section or refer to the full documentation.

