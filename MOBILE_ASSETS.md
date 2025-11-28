# Mobile App Assets Guide

## 📱 Generated Assets

Your app now has professionally designed icons and splash screens:

### App Icon
- **Location**: `src/assets/app-icon-1024.png` (1024x1024)
- **Design**: Modern clock icon with yellow and pink gradient matching your app's theme
- Features clean, minimalist design that works well at all sizes

### Splash Screens
- **iOS**: `public/splash-ios.png` (1152x1920)
- **Android**: `public/splash-android.png` (1080x1920)
- Beautiful yellow gradient background with centered timer logo

### Web App Icons
- **192x192**: `public/icon-192.png`
- **512x512**: `public/icon-512.png`
- **Apple Touch Icon**: `public/apple-touch-icon.png`

## 🚀 Using Assets in Native Apps

### For iOS (Xcode)

1. Open your project in Xcode after running `npx cap sync`
2. Navigate to `App/App/Assets.xcassets/AppIcon.appiconset`
3. Drag and drop `app-icon-1024.png` into the icon slots
4. For splash screen:
   - Go to `App/App/Assets.xcassets/Splash.imageset`
   - Replace with `splash-ios.png`

### For Android (Android Studio)

1. Open your project in Android Studio after running `npx cap sync`
2. Navigate to `app/src/main/res/`
3. Replace icons in mipmap folders:
   - Use `icon-512.png` for xxxhdpi (192x192)
   - Use `icon-192.png` for other densities
4. For splash screen:
   - Place `splash-android.png` in `drawable` folder
   - Update `res/drawable/splash.xml` to reference it

## 📋 Next Steps

After adding the assets to your native projects:

```bash
# Build your web app
npm run build

# Sync changes to native platforms
npx cap sync

# Open in native IDE
npx cap open ios   # or
npx cap open android
```

## 🎨 Customization

All assets use your app's color scheme:
- **Primary Yellow**: #FFA200 (HSL: 38 100% 50%)
- **Secondary Pink**: HSL: 326 98% 51%

If you want to modify the designs, update the source files in `src/assets/` and regenerate.
