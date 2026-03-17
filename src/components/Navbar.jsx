import React from 'react'
import { FaInstagram } from "react-icons/fa6";
import { CiLinkedin } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci";

const Navbar = () => {
    return (
        <>

            <div className="bg-gradient-to-r from-pink-500 to-cyan-500 text-white fixed top-0 left-0 right-0 z-[999]">
                <p className="text-center text-sm md:text-base py-1 px-2">
                    You Can Hire Me! for Frontend, MERN Stack  Graphic Design and Social Handling.
                </p>
            </div>

            
            <div className="flex justify-center px-4 mt-20">

                <div className="max-w-6xl w-full flex justify-between items-center px-4 md:px-8 py-3 rounded-full fixed top-14 backdrop-blur-md bg-white/70 shadow-md z-[999]">

                    <div>
                        <h2 className="text-xl md:text-2xl font-bold">
                            MrAtul2k5.
                        </h2>
                    </div>

                    
                    <div className="flex gap-4 text-xl md:text-2xl">
                        <a href="https://www.instagram.com/mratul2k5/">
                            <FaInstagram className="cursor-pointer hover:text-pink-500 hover:scale-110 transition-transform" />
                        </a>

                        <a href="https://www.linkedin.com/in/atul-patel-1a69a13b5/">
                            <CiLinkedin className="cursor-pointer hover:text-blue-500 hover:scale-110 transition-transform" />
                        </a>

                        <a href="">
                            <CiFacebook className="cursor-pointer hover:text-blue-600 hover:scale-110 transition-transform" />
                        </a>
                    </div>

                </div>

            </div>

        </>
    )
}

export default Navbar;