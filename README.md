# 🚀 Agency Website — React + Tailwind + Firebase

A full-featured agency website with a dark theme and an admin panel.

---

## 📁 Project Structure

```
src/
├── admin/
│   ├── components/    # AdminLayout, AdminUI, ProtectedRoute
│   ├── context/       # AuthContext (login/logout)
│   ├── hooks/         # useCollection (Firebase CRUD)
│   └── pages/         # Dashboard, Projects, Services, Team, etc.
├── components/        # Navbar, Footer, Marquee, SectionTag...
├── pages/             # Home, About, Services, Portfolio...
├── firebase.js        # 🔴 Add your Firebase config here
├── App.jsx
└── index.css
```

---

## ⚙️ Setup Instructions

### 1. Install dependencies
```bash
npm install
```

### 2. Configure Firebase
1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Create a new project
3. Add a Web App → copy the config object
4. Open `src/firebase.js` and replace the placeholder values

### 3. Set up Firestore
- In Firebase Console → Firestore Database → Create Database
- Start in **test mode** (you can add rules later)
- Collections are auto-created when you add data from the admin panel

### 4. Run the dev server
```bash
npm run dev
```

---

## 🔐 Admin Panel

- URL: `http://localhost:5173/admin`
- Default username: `admin`
- Default password: `admin@2025`

> ⚠️ **Change the credentials in `src/admin/context/AuthContext.jsx` before deploying!**

---

## 📋 Admin Sections

| Section | What you can manage |
|---|---|
| Projects | Portfolio items with category, tech stack, live URL |
| Services | Agency services with icons and tech stack |
| Team | Team member profiles |
| Testimonials | Client reviews with ratings |
| Careers | Job listings with type and location |
| Subscribers | Newsletter subscriber emails |
| Messages | Contact form submissions (read/reply) |
| Page Content | Hero text, About text, footer info |

---

## 🔥 Firebase Firestore Collections

| Collection | Used for |
|---|---|
| `projects` | Portfolio items |
| `services` | Agency services |
| `team` | Team members |
| `testimonials` | Client reviews |
| `careers` | Job listings |
| `subscribers` | Newsletter emails |
| `messages` | Contact form submissions |
| `settings/content` | Editable page content |

---

## 🚀 Build for Production

```bash
npm run build
```

Deploy the `dist/` folder to Netlify, Vercel, or Firebase Hosting.

---

## 🛠 Tech Stack

- **React 18** + **Vite**
- **Tailwind CSS v3**
- **Framer Motion** (animations)
- **React Router v6** (routing)
- **Firebase Firestore** (database)
- **React Hot Toast** (notifications)
- **Lucide React** (icons)
- **Barlow Condensed** + **Inter** (fonts)
