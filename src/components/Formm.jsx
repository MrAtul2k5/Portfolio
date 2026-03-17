import React, { useState } from "react";
import { MdOutlineMessage } from "react-icons/md";
import { MdCancel } from "react-icons/md";

const Formm = () => {
    const [open, setOpen] = useState(false);

    return (
        <>

            <div className="fixed bottom-6 right-6 z-50">
                <button
                    onClick={() => setOpen(!open)}
                    className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-full shadow-lg"
                >
                    <MdOutlineMessage />
                </button>
            </div>

            {open && (
                <div className="fixed bottom-24 right-6 z-50 w-80 bg-black rounded-2xl shadow-xl p-5">

                    <div className="flex justify-between ">
                        <div><h2 className="text-lg font-semibold mb-3 text-white h-4xl">Contact Me</h2></div>
                        <div ><button onClick={() => setOpen(!open)}
                            className="text-white text-2xl cursor-pointer rounded-full hover:transition-all duration-300 transform hover:scale-105">
                            <MdCancel className="mb-3 h-4xl" />
                        </button></div>
                    </div>

                    <form className="flex flex-col gap-3">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="border p-2 rounded-lg outline-none"
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="border p-2 rounded-lg outline-none"
                        />
                        <input
                            type="text"
                            placeholder="Telegram Username"
                            className="border p-2 rounded-lg outline-none"
                        />
                        <input
                            type="text"
                            placeholder="Subject"
                            className="border p-2 rounded-lg outline-none"
                        />
                        <textarea
                            placeholder="Your Message"
                            className="border p-2 rounded-lg outline-none"
                            rows="3"
                        ></textarea>

                        <button
                            type="submit"
                            className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                        >
                            Send
                        </button>
                    </form>
                </div>
            )}
        </>
    );
};

export default Formm;