# Bahay Trust mobile prototype

An Expo SDK 58 prototype based on the Roomie Manila PRD. It keeps renter and host workflows in one app and prioritizes transparent cost, explainable trust evidence, listing-linked conversations, and viewing requests.

## Run locally

```bash
npm install
npx expo start
```

Scan the QR code with Expo Go, or press `w` for the web preview.

## Demo paths

- Renter: Discover → listing → Roomie Score → request viewing → conversation.
- Renter: Profile → Start a new application.
- Host: Profile → switch to Host → Dashboard / Listings / Inquiries.
- Host: Dashboard or Profile → add up to 10 stored demo applicants.

Demo applicants are stored locally with AsyncStorage. The prototype performs no live verification, payment, escrow, or document upload.

## Expo Build

The app config preserves the linked project identity (`@bahay-trust/bahay-trust`). The prior internal build URL no longer has a downloadable artifact. Before the next cloud build, authenticate with the owning Expo account and run:

```bash
npx eas-cli@latest init
npx eas-cli@latest build --profile preview --platform android
```

The first command writes the existing Expo project ID into `app.json`; do not create a second Expo project with the same slug.
