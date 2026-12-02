# Float Pool on iPhone: setup on your Mac

The iOS project lives in `ios/`. The game itself is still `index.html`; `npm run build` copies it into the app with the fonts bundled so it works offline.

## One-time setup

1. **Xcode**: install from the Mac App Store (free, big download). Open it once and let it install its extra components.
2. **Node.js**: install the LTS version from https://nodejs.org (needs version 22 or newer). Check in Terminal: `node -v`
3. **Get the project**:
   ```
   cd ~/Documents
   git clone https://github.com/humaira-ahmed-anesthesia/med-surg-shift.git
   cd med-surg-shift
   npm install
   ```

## Run it on your iPhone (free, no developer account needed yet)

1. `npm run ios` (builds the game, syncs it into the iOS project, opens Xcode)
2. In Xcode, click **App** in the left sidebar, then **Signing & Capabilities**.
3. Check **Automatically manage signing**. Under **Team**, choose **Add an Account…** and sign in with your Apple ID. Pick your name (Personal Team).
4. If Xcode says the bundle identifier is taken, change `com.humairaahmed.floatpool` to something unique (and tell Claude so the config matches).
5. Plug in your iPhone with a cable. On the phone: **Settings → Privacy & Security → Developer Mode → On** (it restarts).
6. At the top of Xcode, pick your iPhone as the run destination and press **▶ Run**.
7. First time only, on the phone: **Settings → General → VPN & Device Management →** trust your Apple ID.

A free Personal Team build expires after 7 days; that's fine for testing.

## After any game change

```
git pull
npm run ios
```
Then press ▶ Run in Xcode again.

## TestFlight and the App Store (needs the $99/year Apple Developer Program)

1. Join at https://developer.apple.com/programs/ (approval can take a day or two).
2. In Xcode's **Signing & Capabilities**, switch **Team** to your paid developer team.
3. In App Store Connect (https://appstoreconnect.apple.com) → **Apps → + → New App**: name Float Pool, bundle ID as in Xcode, SKU `floatpool`.
4. In Xcode: set the run destination to **Any iOS Device (arm64)**, then **Product → Archive**.
5. When the Organizer window opens: **Distribute App → App Store Connect → Upload**.
6. In App Store Connect → **TestFlight**, add your friends by email once the build finishes processing.
7. Each new upload needs a higher build number: in Xcode, **App → General → Build** (1, 2, 3…).

## Notes
- The secret review-speed button (tap the patient's face) is turned off in the app. It still works in the web version.
- iPhone only, portrait only. It still runs on iPads.
- Ads and purchases aren't in this first build; the game shows "No ads available right now · Skip" until they're added.
