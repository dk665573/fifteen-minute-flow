# Deployment Guide - 15-Minute Timer

## Mobile App Deployment (iOS & Android)

### Prerequisites
- Git repository connected to Lovable
- Node.js installed (v18 or higher)
- For iOS: macOS with Xcode 14+
- For Android: Android Studio with SDK 33+

### Initial Setup

1. **Clone your repository:**
```bash
git clone <your-repo-url>
cd <project-folder>
npm install
```

2. **Initialize Capacitor (if not already done):**
```bash
npx cap init
```
Use these values when prompted:
- App ID: `app.lovable.2d3a08e12e884203a5ff9bce8c8867fe`
- App Name: `15-Minute Timer`

3. **Add platforms:**
```bash
npx cap add ios
npx cap add android
```

4. **Build the web app:**
```bash
npm run build
```

5. **Sync with native platforms:**
```bash
npx cap sync
```

### iOS Deployment

1. **Open in Xcode:**
```bash
npx cap open ios
```

2. **Configure in Xcode:**
   - Select your development team in Signing & Capabilities
   - Add "Push Notifications" capability
   - Ensure "Background Modes" → "Remote notifications" is enabled
   - Update Bundle Identifier if needed

3. **Run on device:**
   - Connect your iPhone via USB
   - Select your device in Xcode
   - Click the Run button (⌘R)

4. **For App Store submission:**
   - Update version number in Info.plist
   - Create app listing in App Store Connect
   - Archive the app (Product → Archive)
   - Upload to App Store Connect
   - Submit for review

**Important iOS Notes:**
- Notifications only work on physical devices
- Test on device before submitting
- Ensure proper provisioning profiles

### Android Deployment

1. **Open in Android Studio:**
```bash
npx cap open android
```

2. **Configure in Android Studio:**
   - Update `applicationId` in `app/build.gradle` if needed
   - Set version code and version name
   - Generate signed APK/Bundle for release

3. **Run on device:**
   - Enable USB debugging on Android device
   - Connect via USB
   - Click Run button in Android Studio

4. **For Play Store submission:**
   - Generate signed bundle: Build → Generate Signed Bundle/APK
   - Create app listing in Google Play Console
   - Upload the AAB file
   - Complete store listing
   - Submit for review

**Important Android Notes:**
- Test notifications on physical device
- Ensure all permissions are declared
- Use AAB format for Play Store (not APK)

### Web Deployment

The app can also be deployed as a PWA (Progressive Web App):

1. **Deploy via Lovable:**
   - Click "Publish" button in Lovable editor
   - Your app will be live at `yourproject.lovable.app`

2. **Custom Domain (requires paid plan):**
   - Go to Project → Settings → Domains
   - Follow instructions to connect your domain

3. **Self-hosting:**
   - Build: `npm run build`
   - Deploy the `dist/` folder to any hosting service:
     - Netlify
     - Vercel
     - Firebase Hosting
     - AWS S3 + CloudFront

### Testing Checklist

Before deployment, test:
- [ ] Notifications work on physical devices
- [ ] Timeline loads and saves data
- [ ] Schedule settings persist
- [ ] Dark mode toggle works
- [ ] Navigation between screens
- [ ] Date selection in timeline
- [ ] Labels save correctly
- [ ] App works offline (mobile)

### Updating After Deployment

When you make changes:

```bash
# Pull latest from Lovable
git pull

# Rebuild
npm run build

# Sync with native platforms
npx cap sync

# For iOS
npx cap open ios
# Then rebuild in Xcode

# For Android
npx cap open android
# Then rebuild in Android Studio
```

### Troubleshooting

**Notifications not working:**
- Verify you're testing on a physical device
- Check notification permissions in device settings
- Ensure local-notifications plugin is installed

**Build errors:**
- Clear node_modules: `rm -rf node_modules && npm install`
- Clear Capacitor cache: `npx cap sync`
- For iOS: Clean build folder in Xcode (Shift+Cmd+K)

**App crashes on launch:**
- Check console logs in Xcode/Android Studio
- Verify capacitor.config.ts is correct
- Ensure all plugins are properly installed

### Support

For issues:
- Check Capacitor docs: https://capacitorjs.com/docs
- Lovable docs: https://docs.lovable.dev
- GitHub issues in your repository
