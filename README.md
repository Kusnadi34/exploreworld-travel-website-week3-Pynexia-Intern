# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

# ExploreWorld Travel Website 🌍✈️

A modern, responsive travel agency web application designed to help users explore and book their dream vacations. This project was built as part of the **Week 3 Internship Task at Pynexia Technology**.

## 🚀 Live Demo
You can view the live application here: **[ExploreWorld Travel Website](https://kusnadi34.github.io/exploreworld-travel-website-week3-Pynexia-Intern/)**

## 📖 About The Project
ExploreWorld is a frontend web application that simulates a professional travel booking platform. It features a clean, user-friendly interface that allows users to browse various travel destinations across the globe, filter them based on region and budget, and go through a seamless booking process.

The primary goal of this project was to master React component architecture, state management, responsive design using Tailwind CSS, and deploying a Single Page Application (SPA) to GitHub Pages.

## ✨ Key Features
- **Fully Responsive Design:** Optimized for mobile, tablet, and desktop viewing using Tailwind CSS.
- **Dynamic Destination Filtering:** Users can search for destinations by name/country and filter by region (Asia, Europe, America) and price range.
- **Interactive Booking Flow:** A dedicated booking page and a quick-booking modal with real-time price calculation based on the number of guests.
- **Modern UI Components:** Utilizes `@material-tailwind/react` for sleek interfaces and `lucide-react` for crisp, modern icons.
- **Client-Side Routing:** Seamless navigation between Home, Packages, Reviews, Contact, and Book Now pages without page reloads.

## 🛠️ Tech Stack
- **Framework:** [React 19](https://react.dev/) (Vite)
- **Styling:** [Tailwind CSS v3](https://tailwindcss.com/) & [Material Tailwind](https://www.material-tailwind.com/)
- **Routing:** [React Router DOM v7](https://reactrouter.com/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Deployment:** GitHub Pages (`gh-pages`)

## 📁 Folder Structure
```text
exploreworld-travel-website/
├── public/
├── src/
│   ├── components/    # Reusable UI components (Navbar, Footer, Cards, Modals)
│   ├── pages/         # Main page components (Home, Packages, Contact, etc.)
│   ├── data.js        # Dummy data for destinations
│   ├── App.jsx        # Routing configuration
│   ├── main.jsx       # App entry point
│   └── index.css      # Global styles & Tailwind directives
├── package.json
├── tailwind.config.js
└── vite.config.js
