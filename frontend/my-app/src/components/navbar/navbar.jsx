import { Link, useLocation } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
    const { pathname } = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navbarItems = [
        { label: "Home", path: "/" },
        { label: "About", path: "/about" },
        { label: "Departments", path: "/departments" },
        { label: "Blog", path: "/blog" },
        { label: "Contact", path: "/contact" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0e1524] shadow-2xl py-3 px-6 md:px-12">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Brand Logo / Title */}
                <div className="flex items-center">
                    <Link to="/" aria-label="Star Science Academy home">
                        <h1 className="text-lg sm:text-xl md:text-2xl font-extrabold bg-gradient-to-r from-white via-indigo-200 to-sky-300 bg-clip-text text-transparent tracking-wider uppercase hover:opacity-90 transition-opacity cursor-pointer">
                            STAR SCIENCE ACADEMY
                        </h1>
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button 
                    className="md:hidden flex flex-col items-center justify-center w-8 h-8 space-y-1.5 text-sky-100"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    aria-label="Toggle menu"
                >
                    <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                    <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
                    <span className={`block w-6 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                </button>

                {/* Desktop Navigation Links */}
                <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
                    {navbarItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => {
                                if (pathname === item.path) {
                                    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
                                }
                            }}
                            className="relative py-1 text-sky-100 font-medium transition-colors duration-200 group text-sm lg:text-base"
                        >
                            {item.label}
                            <span className="absolute left-1/2 bottom-0 h-[2px] w-0 bg-sky-900 transition-all duration-300 ease-out -translate-x-1/2 group-hover:w-full"></span>
                        </Link>
                    ))}
                    {/* <Link
                        to="/admin/login"
                        className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
                    >
                        Admin
                    </Link> */}
                </div>
            </div>

            {/* Mobile Menu */}
            <div className={`md:hidden absolute top-full left-0 right-0 bg-[#0e1524] border-t border-slate-800 transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <div className="px-6 py-4 space-y-3">
                    {navbarItems.map((item) => (
                        <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                if (pathname === item.path) {
                                    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
                                }
                            }}
                            className="block py-2 text-sky-100 font-medium transition-colors duration-200 hover:text-blue-400"
                        >
                            {item.label}
                        </Link>
                    ))}
                    <Link
                        to="/admin/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block py-2 px-4 bg-green-600 text-white rounded-lg text-center font-medium hover:bg-green-700 transition-colors"
                    >
                        Admin
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;