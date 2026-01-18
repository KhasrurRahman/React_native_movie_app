# 🎬 Movie App - React Native

My **first React Native mobile app**! This project is inspired by a YouTube tutorial and built as a learning experience. I'm still learning and improving it every day! 🚀

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 📱 About This Project

A movie discovery app that allows users to browse popular movies, search for their favorites, and view movie details. Built with React Native and powered by The Movie Database (TMDB) API.

**This is my learning journey into mobile app development!** 🎓

## ✨ Features

- 🏠 **Home Screen** - Browse popular and trending movies
- 🔍 **Search** - Search for any movie by title
- 🎬 **Movie Cards** - Beautiful movie cards with posters, ratings, and release year
- 📑 **Tab Navigation** - Easy navigation between Home, Search, Saved, and Profile
- 🎨 **Modern UI** - Clean and beautiful design with NativeWind (TailwindCSS)

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| **React Native** | Mobile app framework |
| **Expo** | Development platform & tools |
| **Expo Router** | File-based navigation |
| **TypeScript** | Type-safe JavaScript |
| **NativeWind** | TailwindCSS for React Native |
| **TMDB API** | Movie data and images |

## 📦 Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo Go app on your phone (for testing)

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/React_native_movie_app.git
   cd React_native_movie_app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```
   EXPO_PUBLIC_MOVIE_API_KEY=your_tmdb_access_token_here
   ```
   
   Get your API token from [TMDB](https://www.themoviedb.org/settings/api)

4. **Start the app**
   ```bash
   npx expo start
   ```

5. **Run on your device**
   - Scan the QR code with Expo Go (Android)
   - Scan with Camera app (iOS)

## 📁 Project Structure

```
app/
├── (tabs)/           # Tab-based screens
│   ├── index.tsx     # Home screen
│   ├── search.tsx    # Search screen
│   ├── saved.tsx     # Saved movies
│   └── profile.tsx   # User profile
├── movie/
│   └── [id].tsx      # Movie details (dynamic route)
└── _layout.tsx       # Root layout

components/
├── MoviesCard.tsx    # Movie card component
└── searchBar.tsx     # Search input component

services/
├── api.ts            # TMDB API calls
└── useFetch.ts       # Custom fetch hook

constants/
├── icons.ts          # App icons
└── images.ts         # App images

interfaces/
└── interfaces.d.ts   # TypeScript interfaces
```

## 🎯 What I Learned

- ✅ Setting up a React Native project with Expo
- ✅ File-based routing with Expo Router
- ✅ Using TypeScript for type safety
- ✅ Styling with NativeWind (TailwindCSS)
- ✅ Fetching data from external APIs
- ✅ Creating custom hooks (useFetch)
- ✅ Managing state with useState and useEffect
- ✅ Building reusable components
- ✅ Handling environment variables

## 🚧 Still Working On

- [ ] Save favorite movies
- [ ] User profile functionality
- [ ] Movie details page improvements
- [ ] Better error handling
- [ ] Loading animations

## 🙏 Credits

- Tutorial inspiration from YouTube
- Movie data from [TMDB](https://www.themoviedb.org/)
- Icons and images from various sources

## 📄 License

This project is for learning purposes.

---

Made with ❤️ while learning React Native
