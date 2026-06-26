# 🎯 AI Powered Mock Interview System

> An AI-powered interview preparation platform that simulates real interview experiences using Google Gemini AI, Speech Recognition, and Facial Emotion Analysis.

![React](https://img.shields.io/badge/React-19-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-blue?logo=typescript)
![Firebase](https://img.shields.io/badge/Firebase-orange?logo=firebase)
![Gemini](https://img.shields.io/badge/Google-Gemini-blue)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?logo=tailwind-css)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 📖 Overview

AI Powered Mock Interview System is a modern web application designed to help students and professionals prepare for technical interviews.

The platform generates interview questions using **Google Gemini AI**, records spoken answers using **Speech-to-Text**, analyzes **facial expressions** during the interview, and provides detailed AI-generated feedback after the interview.

The goal is to create an interview experience that closely resembles a real technical interview.

---

# ✨ Features

### 🤖 AI Generated Interviews

* Dynamic interview questions using Google Gemini AI
* Questions based on:

  * Job Position
  * Experience Level
  * Tech Stack

---

### 🎤 Speech Recognition

* Convert spoken answers into text
* Hands-free interview experience
* Real-time answer recording

---

### 😊 Facial Emotion Detection

* Detect facial expressions during interviews
* Track emotions such as:

  * Happy
  * Neutral
  * Sad
  * Angry
  * Fear
  * Surprise

Built using:

* face-api.js
* MediaPipe

---

### 📊 AI Feedback

After completing the interview, the system generates:

* Technical Feedback
* Behavioral Feedback
* Confidence Score
* Communication Rating
* Emotion Analysis
* Attention Level
* Overall Rating
* Personalized Recommendations

---

### 🔐 Authentication

Secure authentication powered by **Clerk**

* Sign Up
* Login
* Protected Routes

---

### ☁️ Cloud Database

Interview data is stored securely in **Firebase Firestore**.

Stored Information includes:

* User Details
* Interview Questions
* User Answers
* AI Feedback
* Emotion Analysis

---

### 📱 Responsive Design

* Desktop
* Tablet
* Mobile

Built using Tailwind CSS.

---

# 🛠 Tech Stack

## Frontend

* React
* TypeScript
* Vite
* Tailwind CSS
* Shadcn UI
* Framer Motion

## Backend / Cloud

* Firebase Firestore
* Clerk Authentication

## AI

* Google Gemini API

## Speech

* React Speech Recognition
* Web Speech API

## Face Detection

* face-api.js
* MediaPipe

---

# 🏗 System Architecture

```
             User

               │
               ▼

      Enter Interview Details
               │
               ▼

     Google Gemini API
   Generates Interview Questions
               │
               ▼

      Start Interview Session
               │
      ┌────────┴────────┐
      ▼                 ▼

Speech Recognition   Face Detection

      ▼                 ▼

 Spoken Answer      Facial Emotion

      └────────┬────────┘
               ▼

     Firebase Firestore

               ▼

      Gemini AI Feedback

               ▼

      Feedback Dashboard
```

---

# 📂 Project Structure

```
src
│
├── components
├── pages
├── layouts
├── hooks
├── lib
├── services
├── utils
├── context
├── firebase
├── assets
└── App.tsx
```

---

# 🚀 Installation

Clone the repository

```bash
git clone https://github.com/Swaraj234/ai-powered-mock-interview-system.git
```

Go into the project directory

```bash
cd ai-powered-mock-interview-system
```

Install dependencies

```bash
npm install
```

Start the development server

```bash
npm run dev
```

---

# 🔑 Environment Variables

Create a `.env` file.

```env
VITE_GEMINI_API_KEY=YOUR_GEMINI_KEY

VITE_FIREBASE_API_KEY=

VITE_FIREBASE_AUTH_DOMAIN=

VITE_FIREBASE_PROJECT_ID=

VITE_FIREBASE_STORAGE_BUCKET=

VITE_FIREBASE_MESSAGING_SENDER_ID=

VITE_FIREBASE_APP_ID=

VITE_CLERK_PUBLISHABLE_KEY=
```

---

# 🎯 Future Improvements

* Voice Tone Analysis
* Eye Contact Detection
* Resume Upload
* Interview History Analytics
* AI Follow-up Questions
* Multiple Interview Languages
* Coding Interview Mode
* HR Interview Mode
* Video Recording
* Export Feedback as PDF

---

# 🤝 Contributing

Contributions are welcome.

1. Fork the repository

2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit changes

```bash
git commit -m "Added new feature"
```

4. Push

```bash
git push origin feature-name
```

5. Open a Pull Request

---

# ⭐ Support

If you found this project useful,

⭐ Star this repository

🍴 Fork it

🐞 Report issues

💡 Suggest new features

---

# 👨‍💻 Author

**Swaraj Deshmukh**

GitHub:
https://github.com/Swaraj234

LinkedIn:
https://linkedin.com/in/swaraj-tale-767117251/

---

# 📄 License

This project is licensed under the MIT License.
