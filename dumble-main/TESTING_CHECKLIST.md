# ✅ Testing Checklist

## Pre-Testing Setup

- [ ] Dependencies installed (`npm install`)
- [ ] Development server started (`npm start`)
- [ ] App running on device/emulator
- [ ] No console errors on startup

---

## 📱 Phone Login Screen Tests

### Happy Path
- [ ] App shows phone login screen on first launch
- [ ] Gradient header displays correctly
- [ ] "Dumble" logo and tagline visible
- [ ] Phone input has +91 prefix
- [ ] Can enter 10-digit phone number
- [ ] "Send OTP" button is clickable
- [ ] Loading spinner shows after clicking
- [ ] Transitions to OTP screen

### Error Cases
- [ ] Error shown for phone < 10 digits
- [ ] Error shown for empty phone number
- [ ] Error message is readable and helpful

### UI/UX
- [ ] Keyboard opens automatically on phone input
- [ ] Keyboard type is numeric
- [ ] Button disabled during loading
- [ ] Terms and privacy links visible
- [ ] Gradient looks smooth (no banding)

---

## 🔐 OTP Verification Tests

### Happy Path
- [ ] OTP screen shows after phone submission
- [ ] Phone number displayed correctly
- [ ] 4 OTP input boxes visible
- [ ] Can enter digits in each box
- [ ] Demo hint shows "1234"
- [ ] Entering "1234" enables verify button
- [ ] "Verify & Continue" button works
- [ ] Transitions to onboarding

### Error Cases
- [ ] Error shown for wrong OTP (not 1234)
- [ ] Error shown for incomplete OTP
- [ ] Error message is clear

### UI/UX
- [ ] Auto-focus on first OTP box
- [ ] Can tap individual boxes
- [ ] Keyboard is numeric
- [ ] "Change Phone Number" link works
- [ ] Goes back to phone screen when clicked
- [ ] OTP boxes are large enough to tap

---

## 👤 Basic Info Screen Tests

### Happy Path
- [ ] Screen shows after OTP verification
- [ ] Gradient header with title
- [ ] All input fields visible
- [ ] Can enter first name
- [ ] Can enter last name
- [ ] Can enter email
- [ ] Can enter date of birth
- [ ] Can select gender
- [ ] Can select interested in (multiple)
- [ ] "Continue" button works
- [ ] Transitions to interests screen

### Validation
- [ ] Error for empty first name
- [ ] Error for empty last name
- [ ] Error for empty email
- [ ] Error for empty date of birth
- [ ] Error for no gender selected
- [ ] Error for no interested in selected
- [ ] All errors show helpful messages

### UI/UX
- [ ] Gender cards change color when selected
- [ ] Can only select one gender
- [ ] Interested in cards toggle on/off
- [ ] Can select multiple interested in
- [ ] Selected cards show yellow background
- [ ] Keyboard appropriate for each field
- [ ] Can scroll to see all fields
- [ ] Continue button always visible

---

## 🎯 Interests Screen Tests

### Happy Path
- [ ] Screen shows with gradient header
- [ ] Back button visible and works
- [ ] Selection counter shows (0 selected)
- [ ] Search bar visible
- [ ] Category chips visible
- [ ] All 9 categories present
- [ ] Can select interests
- [ ] Counter updates on selection
- [ ] Checkmark appears on selected
- [ ] Can select 3+ interests
- [ ] "Continue" button enabled at 3+
- [ ] Transitions to profile details

### Search Functionality
- [ ] Can type in search bar
- [ ] Results filter as typing
- [ ] Shows relevant interests only
- [ ] Empty state if no results
- [ ] Clear search shows all again

### Category Filter
- [ ] Can tap category chips
- [ ] Active category highlighted
- [ ] Shows only that category's interests
- [ ] All categories have emojis
- [ ] Can scroll categories horizontally

### Validation
- [ ] Continue disabled with < 3 interests
- [ ] Error message if trying to continue
- [ ] Counter shows current selection
- [ ] No maximum limit enforced

### UI/UX
- [ ] Back button goes to previous screen
- [ ] Selected interests have yellow bg
- [ ] Checkmarks visible on selected
- [ ] Can deselect interests
- [ ] Smooth scrolling
- [ ] Category emojis display correctly
- [ ] Interest cards are touch-friendly

---

## 📝 Profile Details Screen Tests

### Happy Path
- [ ] Screen shows with header
- [ ] Back button works
- [ ] Bio textarea visible
- [ ] Can type bio (max 500 chars)
- [ ] Character counter updates
- [ ] Can enter occupation
- [ ] Can enter education (optional)
- [ ] Can enter height (optional)
- [ ] Can select dating intention
- [ ] "Continue" button works
- [ ] Completes onboarding
- [ ] Shows main app

### Validation
- [ ] Error for empty bio
- [ ] Error for empty occupation
- [ ] Error for no dating intention
- [ ] Bio stops at 500 characters
- [ ] Height accepts numbers only
- [ ] All errors are clear

### UI/UX
- [ ] Bio textarea expands for text
- [ ] Character counter shows 0/500
- [ ] Counter updates in real-time
- [ ] Dating intention cards selectable
- [ ] Selected card shows yellow bg
- [ ] Optional fields marked clearly
- [ ] Can scroll to see all fields
- [ ] Back button preserves data

---

## 🔄 Navigation Flow Tests

### Forward Navigation
- [ ] Phone → OTP works
- [ ] OTP → Basic Info works
- [ ] Basic Info → Interests works
- [ ] Interests → Profile Details works
- [ ] Profile Details → Main App works

### Backward Navigation
- [ ] OTP → Phone works (change number)
- [ ] Interests → Basic Info works (back)
- [ ] Profile Details → Interests works (back)
- [ ] Data preserved when going back
- [ ] Selections maintained when going back

### State Management
- [ ] Auth state updates on login
- [ ] Onboarding state updates on completion
- [ ] User data stored correctly
- [ ] Tokens stored correctly
- [ ] State persists during navigation

---

## 🎨 UI/Visual Tests

### Colors
- [ ] Primary yellow (#FFC629) used correctly
- [ ] Gradient smooth (yellow → orange)
- [ ] Background white throughout
- [ ] Text dark and readable
- [ ] Selected states use yellow
- [ ] Borders light gray

### Typography
- [ ] Headers bold and large (28px)
- [ ] Body text readable (16px)
- [ ] Labels clear (16px, bold)
- [ ] Placeholders lighter gray
- [ ] All text properly aligned

### Spacing
- [ ] Consistent padding (16-24px)
- [ ] Section gaps appropriate
- [ ] No overlapping elements
- [ ] Buttons have proper margins
- [ ] Cards have spacing between

### Responsive
- [ ] Works on small phones
- [ ] Works on large phones
- [ ] Works on tablets
- [ ] No horizontal scroll
- [ ] All content visible

---

## 🔌 API Integration Tests

### Mock API
- [ ] Config loads on basic info screen
- [ ] Hobbies load on interests screen
- [ ] OTP verification works (1234)
- [ ] Registration completes
- [ ] No console errors

### Error Handling
- [ ] Network error handled gracefully
- [ ] Timeout handled
- [ ] Invalid response handled
- [ ] User sees error message
- [ ] Can retry after error

---

## 📱 Device-Specific Tests

### Android
- [ ] Back button works correctly
- [ ] Keyboard shows/hides properly
- [ ] Status bar color correct
- [ ] Gradient renders smoothly
- [ ] Touch targets adequate
- [ ] No performance issues

### iOS (if applicable)
- [ ] Safe area respected
- [ ] Keyboard avoidance works
- [ ] Status bar styled correctly
- [ ] Haptic feedback works
- [ ] Smooth animations

---

## ⚡ Performance Tests

### Loading
- [ ] Screens load quickly (< 1s)
- [ ] No lag when typing
- [ ] Smooth scrolling
- [ ] No frame drops
- [ ] Images load fast

### Memory
- [ ] No memory leaks
- [ ] App doesn't crash
- [ ] Smooth transitions
- [ ] No freezing

---

## ♿ Accessibility Tests

### Readability
- [ ] Text large enough
- [ ] High contrast
- [ ] Clear labels
- [ ] Helpful placeholders
- [ ] Error messages clear

### Usability
- [ ] Touch targets 44x44px min
- [ ] Buttons clearly labeled
- [ ] Form fields have labels
- [ ] Error states obvious
- [ ] Success states clear

---

## 🐛 Edge Cases

### Input Validation
- [ ] Very long names handled
- [ ] Special characters in email
- [ ] Invalid date formats
- [ ] Future dates of birth
- [ ] Age under 18
- [ ] Very long bio (500+)
- [ ] Emoji in inputs

### Selection States
- [ ] Selecting/deselecting rapidly
- [ ] Selecting all interests
- [ ] Selecting none
- [ ] Search with no results
- [ ] Empty categories

### Navigation
- [ ] Rapid back/forward
- [ ] Interrupting transitions
- [ ] App backgrounding
- [ ] App foregrounding
- [ ] Device rotation

---

## 🔒 Security Tests

### Data Handling
- [ ] Phone number not logged
- [ ] OTP not logged
- [ ] Tokens stored securely
- [ ] No sensitive data in console
- [ ] No data leaks

### Authentication
- [ ] Invalid OTP rejected
- [ ] Can't skip authentication
- [ ] Can't skip onboarding
- [ ] Logout works (if implemented)
- [ ] Session maintained

---

## 📊 Test Results Summary

### Pass/Fail Counts
- Total Tests: ___
- Passed: ___
- Failed: ___
- Skipped: ___

### Critical Issues
1. ___
2. ___
3. ___

### Minor Issues
1. ___
2. ___
3. ___

### Recommendations
1. ___
2. ___
3. ___

---

## 🎯 Test Scenarios

### Scenario 1: First-Time User
1. Open app
2. Enter phone: 9876543210
3. Send OTP
4. Enter OTP: 1234
5. Fill basic info
6. Select 3+ interests
7. Complete profile
8. Verify main app loads

**Expected**: Smooth flow, no errors

### Scenario 2: Invalid OTP
1. Open app
2. Enter phone: 9876543210
3. Send OTP
4. Enter OTP: 0000
5. Verify error shown

**Expected**: Clear error message

### Scenario 3: Incomplete Form
1. Complete phone/OTP
2. Skip fields in basic info
3. Try to continue

**Expected**: Validation errors shown

### Scenario 4: Back Navigation
1. Complete phone/OTP
2. Fill basic info
3. Go to interests
4. Go back
5. Verify data preserved

**Expected**: All data maintained

### Scenario 5: Search Interests
1. Reach interests screen
2. Search "music"
3. Verify filtered results
4. Clear search
5. Verify all shown

**Expected**: Search works correctly

---

## 📝 Notes

### Testing Environment
- Device: ___
- OS Version: ___
- App Version: 1.0.0
- Date: ___
- Tester: ___

### Additional Comments
___
___
___

---

## ✅ Sign-Off

- [ ] All critical tests passed
- [ ] All major features working
- [ ] No blocking bugs
- [ ] Ready for next phase

**Tested By**: _______________
**Date**: _______________
**Signature**: _______________

---

**Happy Testing! 🎉**

