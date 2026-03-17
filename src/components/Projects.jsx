import React from 'react'
import { FaArrowUpRightFromSquare } from "react-icons/fa6";

const projectData = [
    {
        title: "Canva Access Platform",
        desc: "Platform for Canva templates and premium invites.",
        link: "#"
    },
    {
        title: "Recipe Sharing Community",
        desc: "MERN app where users share and discover recipes.",
        link: "#"
    },
    {
        title: "Telegram Filestore Bot",
        desc: "Python bot for storing and sharing files.",
        link: "#"
    },
    {
        title: "Music WebApp",
        desc: "Music platform with playlist support.",
        link: "#"
    },
    {
        title: "DeepSeek Clone",
        desc: "Clone of DeepSeek AI platform.",
        link: "#"
    },
    {
        title: "Terabox Extractor",
        desc: "Python script to extract files from Terabox.",
        link: "#"
    }
];

const Projects = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 py-16">

            <p className="text-center text-gray-500 tracking-widest mb-2">
                P&nbsp;R&nbsp;O&nbsp;J&nbsp;E&nbsp;C&nbsp;T&nbsp;S
            </p>
            <h2 className="text-3xl font-bold text-center mb-12">
                SELECTED WORK
            </h2>

          
            <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8">

                {projectData.map((project, index) => (
                    <div
                        key={index}
                        className="p-6 rounded-2xl shadow-md hover:shadow-xl transition duration-300 border border-gray-200 hover:-translate-y-2"
                    >
                        <h2 className="text-xl font-semibold mb-2">
                            {project.title}
                        </h2>

                        <p className="text-gray-600 mb-4">
                            {project.desc}
                        </p>

                        <a
                            href={project.link}
                            className="flex items-center gap-2 text-blue-500 font-medium hover:underline"
                        >
                            View Project
                            <FaArrowUpRightFromSquare />
                        </a>
                    </div>
                ))}

            </div>
        </div>
    )
}

export default Projects