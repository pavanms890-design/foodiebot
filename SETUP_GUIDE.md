# 📖 FoodieBot — Complete Setup & File Guide

## 🗂️ Final Project Structure

```
foodiebot/
├── app.py                    ← Flask backend server
├── foodie.db                 ← SQLite database (keep your original)
├── setup_db.py               ← DB setup script (keep your original)
├── static/
│   ├── style.css             ← NEW: Complete advanced CSS
│   ├── script.js             ← NEW: Complete frontend JavaScript
│   └── logo 1.PNG            ← Your original logo (keep)
└── templates/
    ├── index.html            ← NEW: Home page
    ├── categories.html       ← NEW: Categories page
    ├── recipes.html          ← NEW: Recipes page
    ├── cuisines.html         ← NEW: Cuisines page
    ├── profile.html          ← NEW: Profile page
    └── login.html            ← NEW: Login/Register page
```

---

## ✅ Step-by-Step Setup Instructions

### STEP 1 — Prepare Your Project Folder

1. Create a folder called `foodiebot` anywhere on your computer.
2. Inside `foodiebot`, create two sub-folders:
   - `templates/`
   - `static/`

---

### STEP 2 — Place Files in the Correct Locations

#### Root folder (`foodiebot/`):
| File | Where to put it |
|------|----------------|
| `app.py` | `foodiebot/app.py` |
| `foodie.db` | `foodiebot/foodie.db` |
| `setup_db.py` | `foodiebot/setup_db.py` |

#### `static/` folder:
| File | Where to put it |
|------|----------------|
| `style.css` | `foodiebot/static/style.css` |
| `script.js` | `foodiebot/static/script.js` |
| `logo 1.PNG` | `foodiebot/static/logo 1.PNG` |

#### `templates/` folder:
| File | Where to put it |
|------|----------------|
| `index.html` | `foodiebot/templates/index.html` |
| `categories.html` | `foodiebot/templates/categories.html` |
| `recipes.html` | `foodiebot/templates/recipes.html` |
| `cuisines.html` | `foodiebot/templates/cuisines.html` |
| `profile.html` | `foodiebot/templates/profile.html` |
| `login.html` | `foodiebot/templates/login.html` |

---

### STEP 3 — Install Python Dependencies

Open terminal/command prompt in the `foodiebot/` folder and run:

```bash
pip install flask flask-cors python-dotenv
```

---

### STEP 4 — Create the Database (First Time Only)

```bash
python setup_db.py
```
This creates `foodie.db` with all recipes. **Skip if foodie.db already exists.**

---

### STEP 5 — Get a FREE Gemini AI API Key (for Chatbot)

1. Go to: https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key (looks like: `AIzaSy...`)
5. Open `static/script.js`
6. Find **line 7**:
   ```javascript
   const GEMINI_KEY = 'AIzaSyD_PLACEHOLDER_REPLACE_ME';
   ```
7. Replace `AIzaSyD_PLACEHOLDER_REPLACE_ME` with your actual key:
   ```javascript
   const GEMINI_KEY = 'AIzaSyYOUR_ACTUAL_KEY_HERE';
   ```

> **Note:** Without the API key, the chatbot still works using built-in food keyword responses. The AI key gives smarter, more detailed answers.

---

### STEP 6 — Start the Server

```bash
python app.py
```

You should see:
```
🤖 FoodieBot Server - http://localhost:5000
```

---

### STEP 7 — Open in Browser

Visit: **http://localhost:5000**

---

## 🎯 Feature Guide

### 🏠 Home Page (`/`)
- Animated hero with CTA button
- Search bar at top — type any ingredient or recipe name and results appear as a popup overlay
- AI Chatbot button (bottom right) — ask any food question
- Chatbot quick reply buttons: Breakfast, Spicy, Dessert

### 📂 Categories Page (`/categories`)
- 4 category cards: Breakfast, Lunch, Dinner, Desserts
- **Click any category card** → recipe list slides in on the SAME page
- **Click any recipe card** → popup modal with ingredients, steps, video
- **Heart button** in modal saves to favorites

### 🍽️ Recipes Page (`/recipes`)
- Filter buttons: All, Vegetarian, Non-Veg, Starters
- Click filter to show/hide recipe types
- **Click any recipe card** → popup modal with full details
- **Heart button** to save favorites

### 🌍 Cuisines Page (`/cuisines`)
- 4 cuisine cards: Indian, Italian, Chinese, Mexican
- **Click any cuisine** → recipe list slides in on same page
- **Click recipe** → full popup modal

### 👤 Profile Page (`/profile`)
- Shows your name and email (from login or defaults)
- Displays all recipes you have favorited (❤️)
- Click any favorite recipe → opens modal again

### 🔐 Login Page (`/login`)
- Tab switching between Login and Register
- Form validation with error messages
- Social login buttons (UI only — demo)
- Saves user info to localStorage

---

## 🎨 CSS Customization (Optional)

All CSS variables are at the top of `static/style.css` starting at **line 1**:

```css
:root {
  --primary:  #ff9500;   /* Main orange color */
  --primary2: #ffb703;   /* Golden accent */
  --bg:       #0d0d0d;   /* Background (dark) */
  --text:     #f0f0f0;   /* Text color */
  --radius:   16px;      /* Border radius */
}
```

Change `--primary` to any color to retheme the whole site!

---

## 🔧 Adding More Recipes

Open `static/script.js` and find the `RECIPES_DB` object (around **line 30**).

Add a new recipe like this:
```javascript
'Recipe Name': {
  category: 'breakfast',   // breakfast/lunch/dinner/desserts/veg/non-veg/starters
  badge: 'breakfast',
  img: 'https://your-image-url.jpg',
  time: '30 min',
  difficulty: 'Easy',
  servings: 4,
  desc: 'Short description of the recipe.',
  ingredients: ['ingredient 1', 'ingredient 2', 'ingredient 3'],
  steps: ['Step 1', 'Step 2', 'Step 3'],
  video: 'https://www.youtube.com/embed/VIDEO_ID_HERE'
},
```

For YouTube video embed:
- Original URL: `https://www.youtube.com/watch?v=dQw4w9WgXcQ`
- Embed URL:    `https://www.youtube.com/embed/dQw4w9WgXcQ`

---

## ❓ Troubleshooting

| Problem | Solution |
|---------|----------|
| Page shows "Database not found" | Run `python setup_db.py` first |
| Logo not showing | Make sure `logo 1.PNG` is in `foodiebot/static/` |
| Chatbot gives basic answers | Add your Gemini API key to `script.js` line 7 |
| Page not loading | Make sure Flask server is running: `python app.py` |
| CSS not applying | Hard refresh browser: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac) |
| Profile favorites empty | Go to Recipes and click ❤️ heart button on recipes |
| Search not working | Type in the top search bar and wait 0.3 seconds |

---

## 📞 Support

This is a BCA Academic Project. All code is self-contained and works offline (except chatbot AI which needs internet for Gemini, but has fallback responses).
