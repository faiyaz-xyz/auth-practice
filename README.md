### Authentication Using Firebase in React

This project is a **playground** to understand **Firebase Auth** inside a **React app**.
It’s not meant to be a perfect, production-level project – just a learning lab to try out:

- Creating a Firebase project
- Connecting Firebase to React
- Using Firebase Authentication (Sign Up and Login)
- Handling basic auth state in the UI

---

## 🔧 Tech Used

- **React** (Vite)
- **Firebase** (Authentication)
- **Tailwind CSS** (basic styling)

---

## ⚠️ Disclaimer

This repo is mainly for **practice**:

- Code is written to **learn concepts**, not to be “cleanest best architecture ever”
- Error handling, security, structure, etc. are **very basic**
- Perfect UI/UX was **not the goal** here

Use this as:

- A reference for your future projects
- A starting point to build better auth systems later

---

## ✨ Features

- 🔐 **User Signup** with email & password
- 🔑 **User Login** with email & password
- 👤 Shows basic user info (like email in console) when logged in

---

## 🚀 Getting Started

### 1️⃣ Clone the Repo

```bash
git clone https://github.com/faiyaz-xyz/auth-practice.git
cd auth-practice
```

### 2️⃣ Install Dependencies

```bash
npm install
```

(or)

```bash
yarn install
```

---

## 🔥 Firebase Setup

### 3️⃣ Create a Firebase Project

1. Go to Firebase Console
2. Click **Add project** → create a new project
3. Go to **Build → Authentication** and enable:

   - **Email/Password** sign-in method

### 4️⃣ Add a Web App to Firebase

1. In project settings, click **Add app → Web**
2. Register the app, and Firebase will show you a config object like:

```js
const firebaseConfig = {
  apiKey: "YOUR_KEY",
  authDomain: "your-app.firebaseapp.com",
  projectId: "your-app",
  storageBucket: "your-app.appspot.com",
  messagingSenderId: "123...",
  appId: "1:123:web:abc...",
};
```

3. Copy that and put it into `firebaseConfig.js`:

```js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  // your config here
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
```

---

## 🧪 How to Use the App

### 5️⃣ Run the Dev Server

```bash
npm run dev
```

(or)

```bash
npm start
```

Then open the URL in your browser (usually `http://localhost:5173` or `http://localhost:3000` depending on setup).

---

## 🧠 What This Project Teaches

- How to **connect Firebase** into a React app
- How to **sign up** and **log in** users using Firebase Auth

This is a good base to later add:

- Protected routes
- Password reset
- Social login (Google, GitHub, etc.)
- More advanced UI & error handling

---

## 📝 Notes

- This project is **not** optimized, refactored, or fully secured
- Code choices were made to **understand concepts first**
- Feel free to fork/clone and clean it up, refactor components, and improve structure as you grow
