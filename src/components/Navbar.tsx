import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/Button";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-6"
            }`}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                {/* Bloco de logos */}
                <div className="flex items-center gap-3 sm:gap-4">
                    {/* Logo BAI */}
                    <div className="bg-white rounded-xl shadow-sm flex items-center justify-center h-11 px-4">
                        <img
                            src={"/banco_bai-removebg-preview.png"}
                            alt="Banco BAI"
                            className="h-6 w-auto object-contain"
                        />
                    </div>

                    {/* Texto "Powered By" */}
                    <span
                        className={`hidden sm:inline font-mono text-xs tracking-wide transition-colors ${
                            isScrolled ? "text-stone-500" : "text-white/80"
                        }`}
                    >
                        Powered By
                    </span>

                    {/* Logo GEDAE — fundo escuro para combinar com o logo preto */}
                    <div className="bg-[#111418] rounded-xl shadow-sm flex items-center justify-center h-11 px-4">
                        <img
                            src={"/gedae.png"}
                            alt="GEDAE"
                            className="h-6 w-auto object-contain"
                        />
                    </div>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    <Button variant={isScrolled ? "primary" : "secondary"} size="sm">
                        <a href="https://gedae.ggpen.gov.ao/tech-gest-bai" rel="noopener noreferrer">
                            Login
                        </a>
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                    {isMobileMenuOpen ? (
                        <X className={isScrolled ? "text-[#1a4d2e]" : "text-white"} />
                    ) : (
                        <Menu className={isScrolled ? "text-[#1a4d2e]" : "text-white"} />
                    )}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-stone-100"
                    >
                        <div className="flex flex-col p-4 gap-4">
                            <Button className="w-full mt-2">
                                <a href="https://gedae.ggpen.gov.ao/tech-gest-bai" rel="noopener noreferrer">
                                    Access Platform
                                </a>
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}