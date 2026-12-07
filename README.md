# 🍎 Apple Home Page Clone

A pixel-focused clone of the Apple home page, built with **React + Vite**.
Made for practice: class components, props, and clean data separation.

## ✨ What's inside

- 🧭 **Header**: top nav bar
- 🚀 **LaunchHero**: big product launch banner
- 🎯 **PromoHero**: promo sections
- 🛍️ **ProductCard**: reusable product tiles
- 🦶 **Footer**: links and legal stuff

## 🛠️ Tech stack

- React (class components + props)
- Vite
- CSS
- ESLint

## 📁 Project structure

```
apple-project/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── LaunchHero.jsx
│   │   ├── PromoHero.jsx
│   │   ├── ProductCard.jsx
│   │   └── Footer.jsx
│   ├── data/          # all content lives here, not in App.jsx
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json
```

## 🚀 Getting started

```bash
# clone
git clone <your-repo-url>
cd apple-project

# install
npm install

# run dev server
npm run dev
```

Open `http://localhost:5173` 🎉

## 📦 Scripts

| Command           | What it does           |
| ----------------- | ---------------------- |
| `npm run dev`     | Start dev server (HMR) |
| `npm run build`   | Production build       |
| `npm run preview` | Preview the build      |
| `npm run lint`    | Run ESLint             |

##  What I practiced

- Class components and passing data with props
- Splitting UI into small reusable components
- Moving data out of `App.jsx` into `src/data`
- Layout and styling of a real-world page

## 🗺️ Roadmap

- [ ] Make it fully responsive
- [ ] Add hover and transition polish
- [ ] Deploy (GitHub Pages / Vercel)

## ⚠️ Disclaimer

Educational project only. Not affiliated with Apple Inc. All trademarks belong to their owners.

## 👤 Author

**Eyosi**: Software Engineering student @ ASTU
