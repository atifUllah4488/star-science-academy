import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import heroImage from "../../assets/hero-image.jpg";
import heroImage2 from "../../assets/hero-image2.jpg";
import heroImage3 from "../../assets/hero-image3.jpg";

const HeroImagesSlider = [
    { src: heroImage, alt: "Star Science Academy Campus" },
    { src: heroImage2, alt: "Star Science Academy Students" },
    { src: heroImage3, alt: "Star Science Academy Faculty" },
];

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % HeroImagesSlider.length);
        }, 6000);

        return () => clearInterval(interval);
    }, []);

    const handleNext = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % HeroImagesSlider.length);
    };

    const handlePrev = () => {
        setCurrentIndex((prevIndex) => (prevIndex - 1 + HeroImagesSlider.length) % HeroImagesSlider.length);
    };

    return (
        <section className="reveal pt-24 pb-16 md:pt-32 md:pb-24 bg-slate-950 text-slate-100 min-h-[90vh] flex items-center relative overflow-hidden">
            {/* Background Accent Lights */}
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[300px] sm:w-[400px] md:w-[500px] h-[300px] sm:h-[400px] md:h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
            <div className="absolute -bottom-10 right-10 w-48 sm:w-64 md:w-80 h-48 sm:h-64 md:h-80 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 z-10 w-full">

                {/* Left Content Area */}
                <div className="flex-1 text-center lg:text-left space-y-4 sm:space-y-6 w-full">
                    <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full text-[10px] sm:text-xs md:text-sm font-semibold tracking-wider bg-blue-950/80 border border-blue-500/30 text-blue-400 uppercase shadow-inner">
                        Empowering Future Leaders
                    </span>

                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-tight text-white">
                        STAR SCIENCE{' '}
                        <span className="bg-gradient-to-r from-blue-400 via-sky-400 to-indigo-300 bg-clip-text text-transparent">
                            ACADEMY
                        </span>
                    </h1>

                    <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal px-2">
                        Igniting curiosity and unlocking academic excellence. We provide comprehensive science, medical, and engineering test preparation with expert mentorship.
                    </p>

                    <div className="pt-2 flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-4">
                        <button onClick={() => navigate('/learn-more')} className="px-6 sm:px-8 py-3 sm:py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-600/30 transform hover:-translate-y-0.5 transition-all duration-200 text-sm sm:text-base">
                            Learn More
                        </button>
                        <button onClick={() => navigate('/explore-courses')} className="px-6 sm:px-8 py-3 sm:py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-200 font-semibold rounded-xl shadow-md border border-slate-700/80 hover:border-slate-600 transition-all duration-200 text-sm sm:text-base">
                            Explore Courses
                        </button>
                    </div>
                </div>

                {/* Right Image Area */}
                <div className="flex-1 w-full max-w-md lg:max-w-lg xl:max-w-xl flex justify-center px-4">
                    <div className="relative w-full group">
                        {/* Background Glow */}
                        <div className="absolute -top-4 sm:-top-6 -left-4 sm:-left-6 w-48 sm:w-56 md:w-72 h-48 sm:h-56 md:h-72 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

                        {/* Image Container with Crossfade Effect */}
                        <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl shadow-blue-950/50 border border-slate-800 bg-slate-900">
                            {HeroImagesSlider.map((image, index) => (
                                <img
                                    key={index}
                                    src={image.src}
                                    alt={image.alt}
                                    className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-105 pointer-events-none"
                                        }`}
                                />
                            ))}

                            {/* Previous Button */}
                            <button
                                onClick={handlePrev}
                                aria-label="Previous Image"
                                className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm border border-slate-700/50 z-20"
                            >
                                &#10094;
                            </button>

                            {/* Next Button */}
                            <button
                                onClick={handleNext}
                                aria-label="Next Image"
                                className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-8 sm:w-10 h-8 sm:h-10 rounded-full bg-slate-950/60 hover:bg-slate-950/90 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 backdrop-blur-sm border border-slate-700/50 z-20"
                            >
                                &#10095;
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;