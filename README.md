# Task Manager Home Screen (Expo / React Native)

## What's included
- `App.js` — the full screen: greeting header + avatar, search bar with filter
  button, horizontally scrollable **Categories** row (7 cards: Exercise, Study
  + 5 original ones — Reading, Coding, Music, Cooking, Meditation), and a
  vertically scrolling **Ongoing Task** list (8 cards: Mobile App Development,
  Web Development, Push Ups + 5 original ones — UI/UX Design, Data Structures,
  Yoga, Guitar Practice, Journal Writing), each with a progress bar.
- `package.json` — dependencies (Expo, React Native, `@expo/vector-icons`).

## Set up locally
```bash
npx create-expo-app task-manager-home
cd task-manager-home
npx expo install @expo/vector-icons
```
Then replace the generated `App.js` with the one provided here, and run:
```bash
npx expo start
```
Scan the QR code with Expo Go (iOS/Android) or press `w` for web.

## Before you match it to your Figma
This build uses a generic purple/blue palette and placeholder icon set since
I couldn't open your actual Figma file. Before submitting:
1. Open the Figma link and note the exact hex colors, font family, corner
   radius, and spacing values.
2. Update the `styles` object at the bottom of `App.js` — colors are all
   defined inline per component (e.g. `#5B67F1`, `#F7F8FC`) so a find-and-
   replace is quick.
3. If the design uses a specific font (e.g. Poppins, Inter), load it with
   `expo-font` / `@expo-google-fonts` and set it in `fontFamily`.
4. Swap `Ionicons`/`Feather` names for whichever icons best match the design
   if the current ones don't fit visually.

## Submission checklist (per assignment)
1. Push the full Expo project (including `App.js`, `package.json`, etc.) to
   a GitHub repo.
2. On GitHub: **Code → Download ZIP**.
3. Upload that ZIP to Sakai under the assignment.
