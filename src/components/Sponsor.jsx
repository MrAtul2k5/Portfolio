import React from 'react'
import { RiMoneyRupeeCircleFill } from "react-icons/ri";
import { FaPaypal } from "react-icons/fa";
import { FaGithub } from "react-icons/fa6";
import { IoLogoBitcoin } from "react-icons/io5";
import { GiCoffeeCup } from "react-icons/gi";
import { FaTelegram } from "react-icons/fa";

const sponsorData = [
    {
        icon: <RiMoneyRupeeCircleFill className="text-green-600" />,
        title: "UPI", desc: "Quick local support"
    },
    {
        icon: <FaGithub className="text-black" />,
        title: "GitHub Sponsors", desc: "Monthly or one time"
    },
    {
        icon: <FaPaypal className="text-blue-600" />,
        title: "PayPal", desc: "International Payments"
    },
    {
        icon: <IoLogoBitcoin className="text-yellow-500" />,
        title: "Crypto", desc: "Wallet based donation"
    },
    {
        icon: <GiCoffeeCup className="text-brown-500" />,
        title: "Ko-fi", desc: "Buy me a coffee"
    },
    {
        icon: <FaTelegram className="text-sky-500" />,
        title: "Telegram Stars", desc: "Sponsor through Telegram"
    }
];

const Sponsor = () => {
    return (
        <div className="max-w-6xl mx-auto px-4 py-16">

            <p className="text-center text-gray-500 tracking-widest mb-2">
                S&nbsp;P&nbsp;O&nbsp;N&nbsp;S&nbsp;O&nbsp;R&nbsp;S
            </p>

            <h2 className="text-3xl font-semibold text-center mb-12">
                Support my work
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

                {sponsorData.map((sponsor, index) => (
                    <div
                        key={index}
                        className="p-6 rounded-xl border border-gray-200 bg-white 
                        hover:shadow-md hover:-translate-y-1 transition duration-300"
                    >


                        <div className="text-3xl mb-4">
                            {sponsor.icon}
                        </div>


                        <h3 className="text-lg font-semibold mb-1">
                            {sponsor.title}
                        </h3>


                        <p className="text-gray-600 text-sm">
                            {sponsor.desc}
                        </p>

                    </div>
                ))}

            </div>

        </div>
    )
}

export default Sponsor;