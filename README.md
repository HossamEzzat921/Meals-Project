# 🍽️ Gourmet Recipe Collection

A beautiful web application to search and explore meal recipes from around the world using TheMealDB API and country information from REST Countries API.

## ✨ Features

- 🔍 **Search Meals**: Search by meal name
- 🌍 **Country Information**: View details about the country of origin with flag, region, and population
- 📖 **Detailed Recipes**: Full ingredients, measurements, and cooking instructions
- 🌙 **Dark Mode**: Toggle between light and dark themes
- 📱 **Responsive Design**: Works on desktop, tablet, and mobile devices
- 🎥 **YouTube Links**: Watch cooking videos for selected meals
- 💾 **Local Storage**: Your dark mode preference is saved

## 🚀 Deployment on GitHub Pages

### Step 1: Create a GitHub Repository

1. Go to [github.com](https://github.com) and log in to your account
2. Click the **+** icon in the top right and select **New repository**
3. Name your repository (e.g., `meal-recipe-app`)
4. Make it **Public** (required for GitHub Pages)
5. Click **Create repository**

### Step 2: Initialize Git and Push Your Code

```bash
# Navigate to your project directory
cd /home/hossam/Documents/DEPI/Technical/Lectures/lect-18-project

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Meal Recipe App with details page and country API"

# Add remote repository (replace USERNAME and REPO_NAME)
git remote add origin https://github.com/USERNAME/REPO_NAME.git

# Rename branch to main if needed
git branch -M main

# Push to GitHub
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** section (left sidebar)
4. Under **Source**, select **Deploy from a branch**
5. Select **main** branch and **/root** folder
6. Click **Save**
7. Wait a few minutes for deployment
8. Your site will be available at: `https://USERNAME.github.io/REPO_NAME`

## 📊 API Used

- **TheMealDB API**: Free meal recipe database
  - Search meals: `search.php?s=meal_name`
  - Get meal details: `lookup.php?i=meal_id`
  - Get all meals by letter: `search.php?f=a`

- **REST Countries API**: Country and region information
  - Get country info: `/name/{country_name}`

## 🎯 Project Structure

```
lect-18-project/
├── index.html              # Home page with meal listing
├── details.html            # Meal details page
├── assets/
│   ├── css/
│   │   ├── style.css       # Main styles
│   │   ├── responsive.css  # Mobile responsive styles
│   │   └── ...other css files
│   ├── js/
│   │   ├── meals-app.js    # Main app logic
│   │   ├── details.js      # Details page logic
│   │   └── ...other js files
│   ├── images/
│   └── fonts/
└── README.md               # This file
```

## 🛠️ Technologies Used

- **HTML5**: Semantic markup
- **CSS3**: Modern styling with CSS variables
- **Bootstrap 5**: Responsive grid and components
- **JavaScript (ES6+)**: Async/await, Fetch API, DOM manipulation
- **Font Awesome**: Icons

## 🎨 Features Implemented

### Assignment Requirements:

✅ **صفحة ال Details** (Details Page)

- Full meal information display
- Ingredients with measurements
- Step-by-step cooking instructions
- YouTube video links
- Category and area information

✅ **Country API** (REST Countries Integration)

- Country flag display
- Region and sub-region information
- Capital city display
- Population data
- Automatic lookup based on meal area

✅ **Hosting on GitHub**

- Repository setup
- GitHub Pages deployment
- Live website available online

## 💡 Usage

1. Visit the home page
2. Search for meals by name or browse the default collection
3. Filter by region/area if available
4. Click "View Details" on any meal to see:
   - Full recipe with ingredients
   - Cooking instructions
   - Country information
   - YouTube video link (if available)
5. Toggle dark mode with the moon/sun icon

## 🔒 Data Privacy

This app uses public APIs and does not store any personal data. Dark mode preference is stored locally in your browser only.

## 📞 Support

For issues or suggestions, please check the API documentation:

- [TheMealDB API Docs](https://www.themealdb.com/api.php)
- [REST Countries API Docs](https://restcountries.com/)

---

**Made with ❤️ for DEPI Technical Lectures - Lecture 18**
