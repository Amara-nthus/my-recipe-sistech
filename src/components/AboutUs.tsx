import React from 'react';

export default function AboutUs() {
  return (
    <section id="about" className="scroll-mt-24 pt-16 pb-10">
      <div className="bg-[#F5EFE6] rounded-3xl p-8 md:p-14 shadow-sm border border-[#e8dfd1] max-w-4xl mx-auto flex flex-col items-center text-center space-y-6">
        

        <h2 className="text-3xl font-extrabold text-[#3E2723]">ABOUT ME ( ⸝⸝´ ᵕ `⸝⸝) </h2>
        
        <div className="space-y-4 text-[#3E2723]/80 leading-relaxed text-md md:text-lg text-justify md:text-center max-w-3xl">
          <p>
            Welcome to my favorite recipe website! This site is created as a platform to collect and share various recipes I love. Each recipe featured here is selected based on my personal taste and represents dishes I often enjoy or want to try making myself.
          </p>
          <p>
            Besides being a collection of recipes, this website is also the first assignment for the Sistech course. Through this project, I learned to combine creativity in web design with the ability to develop an informative, simple, and user-friendly web application.
          </p>
          <p>
            I hope this website can serve as an inspiration for anyone looking for daily cooking ideas. May each recipe available help create a more enjoyable cooking experience and produce delicious meals to be shared with family and friends.
          </p>
          <p className="font-semibold text-[#D96C4A] pt-4 text-xl">
            Thank you for visiting, and happy cooking with my favorite recipes!
          </p>
        </div>

      </div>
    </section>
  );
}