import React from 'react'
import { FaInstagram } from "react-icons/fa6";
import { CiLinkedin } from "react-icons/ci";
import { CiFacebook } from "react-icons/ci";

const Footer = () => {
    return (
        <>
            <div className='bg-black w-full py-4 md:py-5 text-white rounded-t-xl'>

                <div className="flex gap-4 md:gap-6 text-xl md:text-2xl justify-center mt-2 md:mt-3">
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

                <div className='flex justify-center mt-3 md:mt-4 text-xs md:text-sm text-center px-2'>
                    <p>
                        © 2026 Owned by <span className='font-bold'>@MrAtul2k5.</span> All rights reserved.
                    </p>
                </div>

            </div>
        </>
    )
}

export default Footer;