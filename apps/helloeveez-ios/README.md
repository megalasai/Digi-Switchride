# Helloeveez iOS Rider App

Ride-share / rental rider app branded for **Helloeveez**. Copied from `apps/customer-ios` — that original app is unchanged.

Native Swift + SwiftUI. Theme matches the Helloeveez website (green `#22c55e`, dark `#052e16`, background `#f7faf7`).

The API host is **not** on the login screen. It is set in `DigiSwitchride/Config/AppConfig.swift`:

```swift
static let apiBaseURL = "https://fleetel-switchride-pmxt5.ondigitalocean.app/api/v1"
static let tenantSlug = "helloeveez"
```

Suggested bundle id: `com.helloeveez.rideshare`

## There is no installable `.ipa` in this repo

Apple does not allow sideloading an unsigned IPA the way Android uses an APK.

| What you want | How |
|---------------|-----|
| Your iPhone (POC) | Mac + Xcode → open the sources → **Signing & Capabilities** → your Team → Run on the device |
| Testers | Apple Developer Program + **TestFlight** |
| App Store | Same, plus App Store Connect review |

The Xcode project file is not checked in. On a Mac: **File → New → Project → App**, product name **Helloeveez**, add every `.swift` file and `Info.plist` under `DigiSwitchride/`.

You **cannot** produce a working iOS install from Windows.
