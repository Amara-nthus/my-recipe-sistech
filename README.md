# Vyc Recipe

Vyc Recipe is a web application where users can explore, search, and manage food recipes. This project was built using modern web tools to create a fast and easy-to-use interface. 

This website was developed for the **Sistech First Assignment**. It connects clean UI/UX design with clean programming logic.

## Core Features

- **Mapping Concept to Display Data:** The app uses the `.map()` function to read a list of recipes from a data file and automatically display them as individual cards on the screen. It also uses mapping to show ingredients and cooking steps on the detail page.
- **Search and Filtering Feature:** Users can type a recipe name in the search bar to find it instantly. They can also click on category buttons (*All*, *Main Course*, *Snacks*, *Dessert*) to filter the recipes.
- **Conditionally Display Data/Message:** The app changes what it shows based on certain conditions. For example, if a search has no results, it displays a friendly "Recipe not found" message. It also shows a warning badge if a recipe contains allergens.
- **React Controlled Form:** There is a form section where users can add their own new recipes. The input fields are fully controlled using React `useState` hooks.
- **Reusable Components:** The application code is organized into separate, clean component files (like `Navbar`, `Footer`, `RecipeCard`, and `AddRecipeForm`) so they can be easily reused and managed.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Library:** React
- **Language:** TypeScript / JavaScript
- **Styling:** Tailwind CSS

**How to Run the Project Locally??**

git clone <https://github.com/Amara-nthus/my-recipe-sistech.git>
cd <my-recipe-sistech>

**Install Dependencies**
Make sure you have Node.js installed, then run:
npm install

**Run the Development Server**
npm run dev

**Open in Browser**
Open your browser and visit:
http://localhost:3000
