"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    // Prevent scrolling when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isMenuOpen]);

    const navItems = [
        // { name: "Home", path: "/" },
        { name: "Services", path: "/our-services" },
        { name: "About", path: "/about" },
        { name: "Works", path: "/works" },
        { name: "Contacts", path: "/contacts" },
     
    ];

    return (
        <>

            <nav className="navbar-bg py-4 px-4 md:px-6 lg:px-10 z-50 sticky top-0 shadow-2xl">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <div className="flex items-center">
                        <Link href="/" className="flex items-center">
                            <Image
                                src="/logo.jpg"
                                alt="logo"
                                width={1000}
                                height={1000}
                                className="w-[40px] md:w-[70px] h-[60px] rounded-full logo-glow"
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex space-x-6">
                        {navItems.map((item) => (
                            <Link key={item.name} href={item.path}>
                                <div
                                    className={`custombevietnam nav-item underline-effect w-[90px] h-[45px] rounded-full flex justify-center items-center text-[14px] font-medium ${pathname === item.path
                                        ? "active"
                                        : "text-white hover:text-white"
                                        }`}
                                >
                                    {item.name}
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Contact Us Button */}
                    <div className="hidden md:block">
                        <Link href="/contact">
                            <div className="contact-btn text-white py-3 px-8 rounded-full text-[14px] font-semibold shadow-lg">
                                Contact Us
                            </div>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <div
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="relative w-12 h-12 flex items-center justify-center focus:outline-none z-50 rounded-full bg-black/20 backdrop-blur-sm"
                            aria-label="Toggle menu"
                        >
                            <span
                                className={`absolute block w-7 h-[3px] hamburger-line rounded-full transform transition-all duration-300 ease-in-out ${isMenuOpen ? "rotate-45" : "-translate-y-2"
                                    }`}
                            ></span>
                            <span
                                className={`absolute block w-7 h-[3px] hamburger-line rounded-full transition-all duration-200 ease-in-out ${isMenuOpen ? "opacity-0" : "opacity-100"
                                    }`}
                            ></span>
                            <span
                                className={`absolute block w-7 h-[3px] hamburger-line rounded-full transform transition-all duration-300 ease-in-out ${isMenuOpen ? "-rotate-45" : "translate-y-2"
                                    }`}
                            ></span>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu - Full Screen Overlay */}
                <div
                    className={`fixed inset-0 mobile-menu z-40 transition-all duration-500 ease-in-out md:hidden ${isMenuOpen
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-full pointer-events-none"
                        }`}
                >
                    <div className="flex flex-col h-full pt-24 px-8">
                        <div className="space-y-10">
                            {navItems.map((item, index) => (
                                <div
                                    key={item.name}
                                    className="mobile-nav-item"
                                >
                                    <Link
                                        href={item.path}
                                        onClick={() => setIsMenuOpen(false)}
                                    >
                                        <div className={`custombevietnam text-4xl font-bold mobile-nav-text underline-effect ${pathname === item.path ? "active" : ""
                                            }`}>
                                            {item.name}
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>

                        <div className="mt-auto mb-16 mobile-contact">
                            <Link href="/contact" onClick={() => setIsMenuOpen(false)}>
                                <div className="contact-btn text-white py-4 px-8 rounded-full text-xl font-bold text-center shadow-2xl">
                                    Contact Us
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
