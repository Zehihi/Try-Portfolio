import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="display-1 text-balance">
            Building Digital Experiences with Purpose and Love Baby
          </h1>
          <div className="space-y-6">
            <h2 className="text-h3 font-medium text-gray-600">
              Hi, I'm <span className="text-gray-900 font-semibold">Zaus Sulit</span> — 
              I love eating and sleeping and chatGPT
            </h2>
            <p className="text-body-lg max-w-2xl">
              No specialization yet, just enjoying the journey of learning and creating.
            </p>
            <div className="pt-4">
              <a
                href="#projects"
                className="inline-block bg-gray-900 text-white px-8 py-4 
                         text-lg font-medium rounded-lg hover:bg-black 
                         transform hover:scale-[1.02] transition-all duration-300 
                         shadow-sm hover:shadow-md"
              >
                View My Work
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
