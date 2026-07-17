import React from "react";
import Link from "next/link";
import { recipeData } from "../../../data/data";

export default async function RecipeDetail({ params }: { params: Promise<{ id: string }> }) {
  
  const resolvedParams = await params;
  
  const recipe = recipeData.find((r) => r.id === parseInt(resolvedParams.id));

  if (!recipe) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FDFBF7]">
        <h1 className="text-2xl font-bold text-[#3E2723]">Resep Tidak Ditemukan</h1>
        <Link href="/" className="mt-4 text-[#D96C4A] hover:underline">
          &larr; Back to Recipe List
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#3E2723] font-sans pb-20">
      
      <div className="max-w-4xl mx-auto px-6 pt-10 pb-6">
        <Link href="/" className="text-[#D96C4A] font-semibold hover:underline flex items-center gap-2 w-fit">
          &larr; Back to Recipe List
        </Link>
      </div>

      <article className="max-w-4xl mx-auto px-6">
        <div className="w-full h-[400px] rounded-3xl overflow-hidden mb-8 shadow-sm">
          <img 
            src={recipe.imageUrl} 
            alt={recipe.title} 
            className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          />
        </div>

        <div className="space-y-4 mb-10">
          <div className="flex items-center gap-4">
            <span className="px-3 py-1 bg-[#D96C4A] text-[#FDFBF7] text-xs font-bold uppercase tracking-wider rounded-full">
              {recipe.category}
            </span>
            {recipe.containsAllergen && (
              <span className="text-sm font-semibold text-red-600">Contains Allergens !</span>
            )}
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#3E2723] leading-tight">
            {recipe.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <div className="md:col-span-1 bg-[#F5EFE6] p-6 rounded-2xl border border-[#e8dfd1] h-fit">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              Ingredients
            </h2>
            <ul className="space-y-3">
              {recipe.ingredients.map((item, index) => (
                <li key={index} className="flex items-start gap-2 text-[#3E2723]/80">
                  <span className="text-[#D96C4A] mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              Steps
            </h2>
            <div className="space-y-6">
              {recipe.steps.map((step, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-8 h-8 shrink-0 bg-[#D96C4A] text-[#FDFBF7] font-bold rounded-full flex items-center justify-center shadow-sm">
                    {index + 1}
                  </div>
                  <p className="text-[#3E2723]/80 leading-relaxed pt-1">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </article>
    </div>
  );
}