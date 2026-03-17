import React from "react";
import { IoMdDownload } from "react-icons/io";

const About = () => {
  return (
    <div className="flex justify-center px-4 mt-32">

      <div className="max-w-6xl w-full flex flex-col md:flex-row justify-between items-center 
      px-6 md:px-10 py-10 rounded-2xl gap-10 
      backdrop-blur-md bg-white/70 shadow-md 
      transform hover:-translate-y-1 transition duration-300">

        
        <div className="text-center md:text-left">
          <p className="text-blue-400 font-medium text-sm md:text-base">
            FULL STACK DEVELOPER
          </p>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-4 mb-4 leading-tight">
            I build simple and <br />
            useful digital <br />
            products.
          </h1>

          <p className="text-gray-600 text-sm sm:text-base">
            Hi, I am Atul. I work on clean frontend interfaces,
            MERN stack <br /> applications, and practical tools that
            solve real user needs.
          </p>

          <div className="flex items-center justify-center md:justify-start gap-2">
            <button  className="flex items-center gap-2 px-5 py-2 rounded-full mt-5 bg-blue-500 text-white hover:bg-blue-600 transition">
              <IoMdDownload />
              <span>Resume</span>
            </button>
          </div>
        </div>

        <div className="p-[4px] rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500">

          <div className="w-52 h-52 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full overflow-hidden bg-white">
            <img
              src="https://mrabhi2k3.vercel.app/_next/image?url=https%3A%2F%2Fi.postimg.cc%2FVkJVJGJC%2Fcirculardp.webp&w=640&q=75"
              alt="developer"
              className="w-full h-full object-cover"
            />
          </div>

        </div>

      </div>

    </div>
  );
};

export default About;