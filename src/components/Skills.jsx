import React from 'react'
import { FaReact, FaNodeJs, FaDocker } from "react-icons/fa";
import { SiMysql, SiMongodb } from "react-icons/si";
import { FaJava } from "react-icons/fa6";
import { BiLogoSpringBoot } from "react-icons/bi";
import { IoLogoPython } from "react-icons/io";

const Skills = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 py-10">
            <p className="text-center text-gray-500 tracking-widest mb-2">S&nbsp;K&nbsp;I&nbsp;L&nbsp;L&nbsp;S</p>
            <h2 className="text-3xl font-bold text-center mb-10">Tech I Use</h2>

            
            <div className="p-6 md:p-10 rounded-3xl shadow-lg hover:shadow-2xl transition-shadow duration-500 bg-white">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    
                    <div className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-blue-50 transition-all duration-300 transform hover:scale-105">
                        <FaReact size={50} className="text-blue-500"/>
                        <h4 className="font-semibold">REACT</h4>
                    </div>

                    
                    <div className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-blue-50 transition-all duration-300 transform hover:scale-105">
                        <SiMysql size={50} className="text-blue-700"/>
                        <h4 className="font-semibold">MySQL</h4>
                    </div>

                    
                    <div className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-green-50 transition-all duration-300 transform hover:scale-105">
                        <SiMongodb size={50} className="text-green-600"/>
                        <h4 className="font-semibold">MongoDB</h4>
                    </div>

                    
                    <div className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-red-50 transition-all duration-300 transform hover:scale-105">
                        <FaJava size={50} className="text-red-600"/>
                        <h4 className="font-semibold">JAVA</h4>
                    </div>

                    
                    <div className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-green-50 transition-all duration-300 transform hover:scale-105">
                        <BiLogoSpringBoot size={50} className="text-green-700 "/>
                        <h4 className="font-semibold">SPRING BOOT</h4>
                    </div>

                    
                    <div className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-yellow-50 transition-all duration-300 transform hover:scale-105">
                        <IoLogoPython size={50} className="text-yellow-500"/>
                        <h4 className="font-semibold">PYTHON</h4>
                    </div>

                    
                    <div className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-green-50 transition-all duration-300 transform hover:scale-105">
                        <FaNodeJs size={50} className="text-green-500"/>
                        <h4 className="font-semibold">NODE JS</h4>
                    </div>

                    
                    <div className="flex flex-col items-center gap-2 p-4 rounded-xl hover:bg-blue-50 transition-all duration-300 transform hover:scale-105">
                        <FaDocker size={50} className="text-blue-400"/>
                        <h4 className="font-semibold">DOCKER</h4>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Skills;