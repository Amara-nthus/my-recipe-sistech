import React from 'react';
import Link from 'next/link';

export interface Recipe {
  id: number;
  title: string;
  category: string;
  containsAllergen: boolean;
  imageUrl: string;
  ingredients?: string[];
  steps?: string[];
}

export default function RecipeCard({ recipe }: { recipe: Recipe }) {
  return (
    <div className="bg-[#F5EFE6] p-5 rounded-xl shadow-sm border border-[#e8dfd1] flex flex-col gap-3 transition-transform hover:scale-105">
      <div className="flex justify-between items-start">
        <h3 className="text-xl font-bold text-[#3E2723]">{recipe.title}</h3>
        <span className="text-xs font-semibold px-2 py-1 bg-[#D96C4A] text-[#FDFBF7] rounded-full">
          {recipe.category}
        </span>
      </div>
      
      {recipe.containsAllergen ? (
        <p className="text-sm text-red-600 font-medium">Contains Alergen !</p>
      ) : (
        <p className="text-sm text-emerald-700 font-medium">No Alergen</p>
      )}
      
      <Link 
        href={`/recipe/${recipe.id}`} 
        className="mt-auto pt-3 text-[#D96C4A] font-semibold text-sm text-left hover:underline inline-block"
      >
        View Details &rarr;
      </Link>
    </div>
  );
}