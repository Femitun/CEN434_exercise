# CEN434 Exercise

This repository contains **HTML-only practice pages** as well as **React Native (TSX) files** for mobile app practice.

---

## HTML-only pages (for practice)

* **blog.html** — Simple blog layout using tables, anchors, and forms
* **ecommerce.html** — Simple e-commerce page with product listings, a cart table, and a contact form
* **portfolio.html** — Personal portfolio page with images and project links

### Preview locally

Open any of the HTML files directly in your browser or start a simple dev server (e.g., **VS Code Live Server**).

### Deploy options

* **GitHub Pages**: Push this folder to a GitHub repository and enable Pages (deploy from the `main` or `master` branch).

---

## React Native (TSX) files

The project also includes **TypeScript React Native (.tsx) files** used to build and practice mobile application screens and components.

### What the TSX files contain

* **App.tsx** — Entry point of the React Native application
* **Screen components** — Individual screens (e.g., Home, Profile, Details) built with React Native components
* **Reusable components** — Buttons, cards, headers, and other UI components
* **Styles** — Styling handled using `StyleSheet` and inline styles

> These files demonstrate core React Native concepts such as component structure, props, state, and basic navigation patterns.

### How to run the React Native app

1. Ensure **Node.js** is installed
2. Install dependencies:

   ```bash
   npm install
   ```
3. Start the development server:

   ```bash
   npx expo start
   ```

   or (for CLI projects)

   ```bash
   npx react-native run-android
   npx react-native run-ios
   ```

### Purpose

* Practice building mobile UIs with **React Native + TypeScript**
* Understand how TSX files translate UI logic into native components
* Complement the HTML exercises with modern mobile development

---

## Notes

* HTML files are **static** and browser-based
* TSX files are **dynamic** and run inside a React Native environment
* Both sections are meant for learning and coursework practice (CEN434)
