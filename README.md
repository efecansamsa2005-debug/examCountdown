# 📚 Exam Countdown - Study Management App

A modern React Native mobile application for students to track exams, manage study sessions, and get AI-powered study assistance.

![React Native](https://img.shields.io/badge/React%20Native-0.81.5-blue)
![Expo](https://img.shields.io/badge/Expo-54.0-black)
![Supabase](https://img.shields.io/badge/Supabase-Backend-green)

## ✨ Features

- **📅 Exam Countdown Timers** - Visual countdown to your upcoming exams
- **📊 Progress Tracking** - Monitor your study progress over time
- **🎨 Customizable Themes** - Personalize exam cards with custom colors
- **🌙 Dark/Light Mode** - Easy on the eyes, day or night
- **🤖 AI Study Companion** - Get help from an AI assistant powered by Groq (Llama 3.3 70B)
- **☁️ Cloud Sync** - Your data synced across devices with Supabase
- **🔐 User Authentication** - Secure login and signup

## 🛠️ Tech Stack

- **Frontend:** React Native, Expo, Expo Router
- **Backend:** Supabase (PostgreSQL)
- **AI:** Groq API (Llama 3.3 70B)
- **State Management:** React Context API
- **Storage:** AsyncStorage, Supabase

## 📁 Project Structure

```
examCountdown/
├── app/                    # Expo Router pages
│   ├── (auth)/            # Authentication screens
│   ├── (tabs)/            # Main tab screens
│   └── _layout.js         # Root layout
├── src/
│   ├── components/        # Reusable components
│   ├── contexts/          # React Context providers
│   ├── constants/         # Theme and constants
│   ├── hooks/             # Custom hooks
│   └── lib/               # Supabase client
├── supabase/              # Database schema
└── assets/                # Images and icons
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18+)
- npm or yarn
- Expo Go app on your phone

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/efecansamsa2005-debug/exam-countdown.git
   cd exam-countdown
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your Supabase credentials:
   ```
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. **Run the app**
   ```bash
   npx expo start
   ```

5. **Scan the QR code** with Expo Go app

## 📱 Screenshots

*Coming soon*

## 🔧 Environment Variables

| Variable | Description |
|----------|-------------|
| `EXPO_PUBLIC_SUPABASE_URL` | Your Supabase project URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Your Supabase anonymous key |

## 📄 License

This project is for educational purposes.

## 👤 Author

**Efe Can Samsa**
- GitHub: [@efecansamsa2005-debug](https://github.com/efecansamsa2005-debug)
- LinkedIn: [Efe Can Samsa](https://www.linkedin.com/in/efe-can-samsa-376287371/)
