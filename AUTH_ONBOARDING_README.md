# Authentication & Onboarding Implementation

## Overview
This implementation adds a complete authentication and onboarding flow to the Dumble dating app with phone number login and a beautiful multi-step onboarding process.

## Features Implemented

### 1. **Phone Authentication** 📱
- Phone number input with country code (+91)
- OTP verification (Static OTP: `1234` for demo)
- Beautiful gradient UI with yellow/orange theme
- Error handling and loading states

### 2. **Onboarding Flow** ✨
The onboarding consists of 3 attractive screens:

#### **Step 1: Basic Information**
- First Name & Last Name
- Email Address
- Date of Birth (YYYY-MM-DD format)
- Gender Selection (with attractive cards)
- Interested In Selection (multi-select)

#### **Step 2: Interests Selection** 🎯
- **90+ hobbies** organized in 9 categories:
  - ⚽ Sports & Fitness
  - 🎵 Music & Arts
  - 🎬 Entertainment
  - 🍕 Food & Drink
  - ✈️ Travel & Adventure
  - 🌿 Lifestyle
  - 🎉 Social
  - 💻 Technology
  - 🐾 Pets & Animals
- Search functionality
- Category filtering with emoji chips
- Minimum 3 interests required
- Selected counter in header

#### **Step 3: Profile Details**
- Bio (max 500 characters with counter)
- Occupation
- Education (optional)
- Height in cm (optional)
- Dating Intention selection

### 3. **State Management** 🗄️
- **useAuthStore**: Manages authentication state, tokens, phone number
- **useUserStore**: Manages user profile and onboarding status
- Zustand for efficient state management

### 4. **API Integration** 🔌
- API service with axios
- Mock OTP verification (static OTP: 1234)
- Configuration endpoints for dropdowns
- User registration endpoint
- Proper error handling

## File Structure

```
src/
├── screens/
│   ├── auth/
│   │   ├── PhoneLoginScreen.tsx      # Phone + OTP login
│   │   └── index.ts
│   └── onboarding/
│       ├── BasicInfoScreen.tsx       # Step 1: Basic info
│       ├── InterestsScreen.tsx       # Step 2: Interests
│       ├── ProfileDetailsScreen.tsx  # Step 3: Profile
│       ├── OnboardingFlow.tsx        # Orchestrator
│       └── index.ts
├── store/
│   ├── useAuthStore.ts               # Auth state
│   ├── useUserStore.ts               # User state (updated)
│   └── index.ts
├── services/
│   ├── api.ts                        # API service
│   └── index.ts
└── navigation/
    └── RootNavigator.tsx             # Updated with auth flow
```

## How to Use

### 1. Install Dependencies
```bash
cd dumble-main
npm install
```

This will install the new dependencies:
- `axios`: For API calls
- `@react-navigation/native-stack`: For navigation

### 2. Start the App
```bash
npm start
```

### 3. Login Flow
1. Enter any 10-digit phone number
2. Click "Send OTP"
3. Enter OTP: **1234**
4. Click "Verify & Continue"

### 4. Onboarding Flow
1. **Basic Info**: Fill all required fields
2. **Interests**: Select at least 3 interests
3. **Profile Details**: Complete your profile
4. Click "Continue" to finish

## UI/UX Highlights

### Design Features
- 🎨 **Gradient Headers**: Yellow to orange gradient (#FFC629 to #FF9500)
- 💛 **Brand Colors**: Consistent yellow theme throughout
- 🎯 **Interactive Cards**: Smooth selection animations
- 📱 **Mobile-First**: Optimized for mobile devices
- ✨ **Smooth Transitions**: Beautiful page transitions
- 🔍 **Search & Filter**: Easy interest discovery
- 📊 **Progress Indicators**: Clear progress through onboarding

### Accessibility
- Clear labels and placeholders
- High contrast text
- Touch-friendly button sizes (56px height)
- Error messages for validation
- Loading states for async operations

## API Integration

### Mock Authentication
Currently using mock authentication with static OTP (1234). To connect to real backend:

1. Update `API_BASE_URL` in `src/services/api.ts`:
```typescript
const API_BASE_URL = 'https://your-backend-url.com/api/v1';
```

2. Replace mock OTP verification in `apiService.verifyOTP()` with real API call

### Backend Endpoints Used
- `GET /config/onboarding` - Get onboarding options
- `GET /config/hobbies/categories` - Get hobbies by category
- `POST /auth/register` - Register new user

## Configuration

### Static OTP
The demo OTP is hardcoded as `1234` in:
- `src/services/api.ts` → `verifyOTP()` method

### Onboarding Requirements
- **Minimum interests**: 3 (configurable in InterestsScreen)
- **Bio max length**: 500 characters
- **Phone number length**: 10 digits

## State Flow

```
App Start
  ↓
Not Authenticated? → PhoneLoginScreen
  ↓ (OTP verified)
Authenticated but not onboarded? → OnboardingFlow
  ↓ (Onboarding complete)
Main App (TabNavigator)
```

## Customization

### Change Colors
Edit `src/theme/colors.ts`:
```typescript
primary: '#FFC629',        // Main yellow
gradientEnd: '#FF9500',    // Orange gradient
```

### Change OTP Length
In `PhoneLoginScreen.tsx`, update the OTP input array:
```typescript
{[0, 1, 2, 3].map((index) => ( // Change array length
```

### Add More Onboarding Steps
1. Create new screen in `src/screens/onboarding/`
2. Add to `OnboardingFlow.tsx`
3. Update step counter

## Testing

### Test Credentials
- **Phone**: Any 10-digit number (e.g., 9876543210)
- **OTP**: 1234

### Test Data
- Use any valid email format
- Date format: YYYY-MM-DD (e.g., 1995-05-15)
- Height: 100-250 cm

## Troubleshooting

### Issue: "Cannot find module 'axios'"
**Solution**: Run `npm install`

### Issue: Navigation not working
**Solution**: Ensure `@react-navigation/native-stack` is installed

### Issue: Config not loading
**Solution**: Check API_BASE_URL and backend connectivity

## Next Steps

### Recommended Enhancements
1. **Photo Upload**: Add photo upload screen
2. **Location**: Add location selection
3. **Real OTP**: Integrate with SMS service (Twilio, Firebase)
4. **Validation**: Add email/phone validation
5. **Progress Bar**: Add visual progress indicator
6. **Skip Options**: Allow skipping optional fields
7. **Edit Profile**: Add ability to edit after onboarding
8. **Social Login**: Add Google/Apple sign-in

## Screenshots Description

### Phone Login Screen
- Gradient header with heart emoji
- App name "Dumble"
- Phone input with +91 prefix
- OTP input with 4 boxes
- Demo OTP hint
- Terms and privacy links

### Basic Info Screen
- Gradient header
- Form inputs with labels
- Gender selection cards
- Multi-select interested in
- Continue button

### Interests Screen
- Back button in header
- Search bar with emoji
- Category chips with emojis
- Interest grid with checkmarks
- Selected counter
- Fixed footer with button

### Profile Details Screen
- Bio textarea with character count
- Occupation and education inputs
- Height input
- Dating intention cards
- Continue button

## Support

For issues or questions, refer to:
- API Documentation: `API_DOCUMENTATION.md`
- React Navigation docs: https://reactnavigation.org/
- Expo docs: https://docs.expo.dev/

---

**Built with ❤️ for Dumble Dating App**

