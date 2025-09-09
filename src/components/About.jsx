import React from 'react';
import profileImage from '../assets/porf.png';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-4">About Me</h2>
        <div className="max-w-4xl mx-auto mt-16">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-48 h-48 flex-shrink-0">
              <img
                src={profileImage}
                alt="Zaw Ei Win"
                className="w-full h-full rounded-full object-cover shadow-lg ring-4 ring-gray-50"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                I just love listening to music, eating and sleeping. Currently, I'm diving deep into the world of web development, exploring new technologies and building projects to enhance my skills.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <span className="px-4 py-2 bg-gray-100 rounded-full text-gray-700">Currently learning React <br /></span>
                <span className="px-4 py-2 bg-gray-100 rounded-full text-gray-700">Currently learning JavaScript <br /></span>
                <span className="px-4 py-2 bg-gray-100 rounded-full text-gray-700">Currently learning TypeScript <br /></span>
                <span className="px-4 py-2 bg-gray-100 rounded-full text-gray-700">Currently learning Next.js <br /></span>
                <span className="px-4 py-2 bg-gray-100 rounded-full text-gray-700">Currently learning Tailwind CSS <br /></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
