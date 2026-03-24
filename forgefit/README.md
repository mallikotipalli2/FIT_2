# 🔥 ForgeFit — Daily Workout Tracker

A **mobile-first, offline-first** Progressive Web App for tracking workouts with zero friction.

Built for real gym usage — not rigid plans, but flexible daily logging.

---

## ✨ Features (MVP)

- **Instant workout logging** — Push / Pull / Legs / Cardio / Custom
- **Dynamic exercises** — search from templates or add your own
- **Set tracking** — reps, weight, completion with one tap
- **Dashboard** — today's status, streak counter, weekly heatmap, volume stats
- **Progress** — exercise history, strength trend charts, personal records
- **Offline-first** — all data in localStorage, works without internet
- **PWA** — installable, app-like experience
- **Mobile-first UX** — bottom nav, large tap targets, one-hand usage

---

## 🧱 Tech Stack

| Layer        | Technology                      |
|-------------|----------------------------------|
| Framework   | Next.js 14 (App Router)          |
| Language    | TypeScript                       |
| Styling     | Tailwind CSS                     |
| State       | Zustand (persisted localStorage) |
| Charts      | Recharts                         |
| PWA         | Custom service worker            |
| Storage     | localStorage (IndexedDB ready)   |

---

## 📁 Project Structure

```
forgefit/
├── public/
│   ├── manifest.json          # PWA manifest
│   ├── sw.js                  # Service worker
│   └── icons/                 # App icons
├── src/
│   ├── app/                   # Next.js App Router pages
│   │   ├── layout.tsx         # Root layout + PWA meta
│   │   ├── page.tsx           # Dashboard (home)
│   │   ├── globals.css        # Global styles
│   │   ├── workout/page.tsx   # Workout logging flow
│   │   ├── progress/page.tsx  # Analytics + history
│   │   └── profile/page.tsx   # User settings
│   ├── components/
│   │   ├── ui/                # Primitives (Button, Card, Input, Modal, Badge)
│   │   ├── layout/            # AppShell, BottomNav, Header
│   │   ├── workout/           # WorkoutTypeSelector, ExerciseCard, SetRow, etc.
│   │   ├── dashboard/         # TodayStatus, StreakCounter, WeeklyHeatmap, VolumeCard
│   │   └── progress/          # ExerciseHistory, StrengthChart, PersonalRecords
│   ├── store/                 # Zustand stores
│   │   ├── useWorkoutStore.ts # Workout state + actions
│   │   └── useUserStore.ts    # User profile + settings
│   ├── models/
│   │   └── types.ts           # All TypeScript interfaces
│   ├── lib/
│   │   ├── constants.ts       # App constants, exercise templates, colors
│   │   ├── calculations.ts    # Volume, streaks, PRs, history
│   │   ├── dates.ts           # Date utilities
│   │   └── id.ts              # Unique ID generation
│   └── hooks/
│       ├── useServiceWorker.ts
│       └── useHydration.ts
├── tailwind.config.ts
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Install & Run

```bash
cd forgefit
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📲 Install as PWA

1. Open the app in Chrome (mobile or desktop)
2. Tap the browser menu → **"Install app"** or **"Add to Home Screen"**
3. The app will install and work offline

> **Note:** Replace the SVG icons in `public/icons/` with proper PNG files (192×192 and 512×512) for best results on all devices.

---

## 🗺️ Roadmap

### Phase 1 (Current) — MVP
- [x] Workout logging (type → exercises → sets)
- [x] Dashboard with streaks + heatmap
- [x] Progress charts + personal records
- [x] Offline-first localStorage
- [x] PWA installable

### Phase 2 — Cloud Sync
- [ ] Supabase backend integration
- [ ] Phone OTP authentication
- [ ] Cross-device sync
- [ ] Workout history export

### Phase 3 — Scale
- [ ] AI-based progression suggestions
- [ ] Diet tracking module
- [ ] WhatsApp/SMS reminders
- [ ] Wearable integration
- [ ] Premium subscription tier

---

## 🎨 Design System

| Workout Type | Color   | Emoji |
|-------------|---------|-------|
| Push        | Red     | 🔴    |
| Pull        | Green   | 🟢    |
| Legs        | Yellow  | 🟡    |
| Cardio      | Blue    | 🔵    |
| Custom      | Purple  | 🟣    |

- **Dark mode** default
- **Bottom navigation** (thumb-friendly)
- **48px+ tap targets**
- **Floating action button** for quick workout start

---

## 📄 License

MIT
