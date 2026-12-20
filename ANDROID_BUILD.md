# BURMAN BOX — Android build foundation

The web app remains a React + Vite project. Capacitor packages the same web app as an Android application.

## Android APK build

1. Push or merge this project to the `main` branch.
2. Open the repository's **Actions** tab.
3. Select **Build BURMAN BOX Android APK**.
4. Run **Run workflow**, or wait for a push to `main`.
5. Open the completed workflow run and download the `burman-box-debug-apk` artifact.
6. Extract the ZIP and install `app-debug.apk` on an Android device.

The workflow creates the Android project in the GitHub Actions runner, builds a debug APK, and uploads it as an artifact. It does not require Android Studio or a PC on the user's side.

## Website build

The existing GitHub Pages workflow continues to build the website using the normal Vite base path. The Android workflow uses a relative asset base so the packaged app loads its files locally.

## Content and legal sources

- TMDB is used for movie metadata, discovery, trailers, and provider availability links. It does not supply movie files.
- Add only personally owned or authorized videos to a future private media library.
- Public-domain/openly licensed films must be checked for title-level rights and source terms before being listed or streamed.
- Do not scrape or rehost commercial streaming services.
- Never put Supabase service-role keys or private provider credentials in frontend code.

## Next integration milestones

1. Add a verified public-domain catalogue source and source/rights labels.
2. Add Supabase Auth and private Storage for the user's own videos, with server-side signed playback URLs and access policies.
3. Add licensed provider deep links and region-aware availability.
4. Add signed release APK/AAB packaging after the app identity and signing credentials are configured.
