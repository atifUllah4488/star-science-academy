import { IoLocationOutline } from "react-icons/io5";
import { MdHeadsetMic } from "react-icons/md";
import { MdOutlineMailOutline } from "react-icons/md";
import { Link } from "react-router-dom";


const Footer = () => {
    return (
        <div className='p-4 bg-[#0e1319]'>
            <div className=" grid items-start grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                <div className="">
                    <div className="mt-6 sm:mt-10">
                        <span className=" text-white font-bold cursor-pointer text-sm sm:text-base">STAR SCIENCE ACADEMY</span>
                        <div className="mt-4 sm:mt-5 flex items-start gap-3">
                            <span><MdHeadsetMic className="text-emerald-400 w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] flex-shrink-0 mt-0.5" /></span>
                            <span className=" text-white hover:text-blue-400 cursor-pointer text-sm sm:text-base">Call Us <span className="block"> 03215738457, 03009126216, 03215704171</span></span>
                        </div>

                        <div className="mt-2 sm:mt-3 flex items-start gap-3">
                            <span ><MdOutlineMailOutline className="text-emerald-400 w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] flex-shrink-0 mt-0.5" /></span>
                            <span className=" text-white hover:text-blue-400 cursor-pointer text-sm sm:text-base"><a href="mailto:info@starscienceacademy.com">Email: info@starscienceacademy.com</a></span>
                        </div>
                    </div>
                </div>

                <div className="mt-6 sm:mt-10 sm:px-8 lg:px-12">
                    <h1 className="text-white text-lg sm:text-xl font-bold">Quick Links</h1>
                    <div className="mt-4 sm:mt-5">
                        <div className="mb-3 text-white cursor-pointer text-sm sm:text-base"><span><Link to="/about">About Us</Link></span></div>
                        <div className="mb-3 text-white cursor-pointer text-sm sm:text-base"><span><Link to="/contact">Contact Us</Link></span></div>
                    </div>
                </div>

                <div className="mt-6 sm:mt-10">
                    <h1 className="text-white text-lg sm:text-xl font-bold">Support</h1>
                    <div className="mt-4 sm:mt-5">
                        <div className="mb-3 text-white cursor-pointer text-sm sm:text-base"><span><Link to="/support-desk">Support Center</Link></span></div>
                        <div className="flex items-start gap-2 mt-3 sm:mt-4">
                            <span><IoLocationOutline className="w-[18px] h-[18px] sm:w-[20px] sm:h-[20px] text-emerald-400 font-bold flex-shrink-0 mt-0.5" /></span>
                            <span className="text-white hover:text-gray-400 cursor-pointer text-sm sm:text-base"><a href="https://maps.google.com/?q=Railway+Park+Attock+City+Pakistan" target="_blank" rel="noopener noreferrer">Pakistan, Railway Park, Attock City,</a></span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full pt-6 sm:pt-10 border-b border-gray-300/30"></div>
            <div className="pt-4 sm:pt-6 items-center text-xs sm:text-sm text-gray-500 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8 lg:gap-12">
                <div className="px-4 sm:px-5 text-white text-center sm:text-left">
                    <p > © 1990 - {new Date().getFullYear()} Star Science Academy</p>
                    <p>All rights reserved</p>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 text-white">
                    Designed & Developed by<a href="https://codsyn.com" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors"><span className="text-emerald-400">Codsyn</span></a>
                </div>

            </div>
        </div>
    )
}
export default Footer