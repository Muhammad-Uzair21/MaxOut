# Fitness Tracker App

A simple mobile application built with **React Native + Expo** that helps users track their daily exercises.

## Features

- 📋 **Home Screen** — View a list of exercises with search and filter
- 🔍 **Exercise Detail Screen** — See image, description, stats, and step-by-step instructions
- ➕ **Add Exercise Screen** — Create custom exercises with a form (name, category, difficulty, duration, calories, description)

## Screens

| Screen | Description |
|---|---|
| Home | Lists all exercises with search bar and stats |
| Exercise Detail | Full details: hero image, stats, description, steps |
| Add Exercise | Form to add a custom exercise |

## Setup & Run

### Prerequisites
- Node.js (v18+)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (for physical device testing)

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd FitnessTracker

# Install dependencies
npm install

# Start the development server
npx expo start
```

### Running on Device
- Scan the QR code with **Expo Go** (Android) or **Camera** (iOS)

### Build APK (Android)
```bash
npx expo build:android
# OR using EAS Build (recommended)
npm install -g eas-cli
eas build --platform android
```

## Project Structure

```
FitnessTracker/
├── App.js                        # Root component + navigation
├── app.json                      # Expo config
├── package.json
├── src/
│   ├── data/
│   │   └── exercises.js          # Default exercises data
│   ├── screens/
│   │   ├── HomeScreen.js         # Exercise list screen
│   │   ├── ExerciseDetailScreen.js  # Exercise detail screen
│   │   └── AddExerciseScreen.js  # Add custom exercise screen
│   └── theme.js                  # Colors and constants
└── assets/                       # Icons and splash
```

## Technologies Used

- React Native
- Expo (~50)
- React Navigation v6 (Native Stack)
- @expo/vector-icons (Ionicons)
- react-native-safe-area-context

## Student Info

- **Name:** [Your Name]
- **ID:** [Your Student ID]
- **Assignment:** Mobile Application Development — Assignment 01
