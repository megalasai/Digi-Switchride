# Helloeveez Rider Android App

Ride-share / rental rider app branded for **Helloeveez**. Copied from `apps/customer-android` (MoventraX) — that original app is unchanged.

Features: home dashboard, vehicle, payments, rental plan, KYC, support, and on-demand hub booking.

The app talks to the same DigitalOcean API as the other rider app. The API host is **not** on the login screen — change it at build time:

- `gradle.properties` → `API_BASE_URL=https://fleetel-switchride-pmxt5.ondigitalocean.app/api/v1`
- `DEFAULT_TENANT_SLUG=helloeveez`

Package / application id: `com.helloeveez.rideshare`

Theme matches the Helloeveez website (`#22c55e` primary, `#052e16` dark, `#f7faf7` background).

## Requirements

- Android Studio Ladybug or newer
- JDK 17
- Android SDK 35

## Build the APK you install on a phone

From `apps/helloeveez-android`:

```cmd
gradlew.bat assembleDebug
```

Install this file:

**`apps/helloeveez-android/app/build/outputs/apk/debug/app-debug.apk`**

On the phone: enable **Install from unknown sources** (or “Install via USB”), copy the APK, open it, install.

## Run from Android Studio

1. Open `apps/helloeveez-android`
2. Sync Gradle
3. Run **app** on a device (API 26+)
4. Sign in against tenant slug `helloeveez`

## Feature map

| Spec area | Where in app |
|-----------|----------------|
| Home | **Home** tab |
| My Vehicle | **Vehicle** tab |
| Payments | **Pay** tab |
| Rental plan | **Plan** tab |
| Profile, KYC, support | **More** |
| Book a ride | **More → Book a ride** |
