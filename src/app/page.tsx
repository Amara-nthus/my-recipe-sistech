"use client";

import { useState } from "react";
import RecipeCard from "../components/RecipeCard";
import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import CategoryFilter from "../components/CategoryFilter";
import AboutUs from "../components/AboutUs";
import Footer from  "../components/Footer";
import { recipeData } from "../data/data";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

const filteredRecipes = recipeData.filter((recipe) => {
  const matchSearch = recipe.title.toLowerCase().includes(searchQuery.toLowerCase());
  

  const matchCategory = selectedCategory === "All" || recipe.category === selectedCategory;
  
  return matchSearch && matchCategory;

  });

return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3E2723] font-sans">
      <Navbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="p-6 md:p-12 max-w-6xl mx-auto space-y-8">
        
        <div id="home" className="scroll-mt-24">
          <HeroSection />
        </div>

        <main>
          <div id="category" className="text-center mb-8 scroll-mt-24">
            <h2 className="text-2xl font-bold text-[#3E2723] mb-6">Pick a Category</h2>
            <CategoryFilter 
              activeCategory={selectedCategory} 
              setActiveCategory={setSelectedCategory} 
            />
          </div>

          <div id="recipes" className="scroll-mt-24">
            {filteredRecipes.length === 0 ? (
              <div className="text-center py-16 bg-[#F5EFE6] rounded-2xl border border-dashed border-[#d2c4b1]">
                <p className="text-lg font-medium text-[#3E2723]/70">
                  Oops, no recipes found in this category.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredRecipes.map((recipe) => (
                  <RecipeCard key={recipe.id} recipe={recipe} />
                ))}
              </div>
            )}
          </div>
        </main>

          <AboutUs />

      </div>

          <Footer />
    </div>
  );
}