import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { ArrowRight, Satellite } from "lucide-react";
 
const SLIDES = ["bai2.webp", "BAI-BANCO1.jpg","conslho-do-bai.webp","visita-bai.jpeg"];
const INTERVAL = 4500; // 5 segundos
 
export function Hero() {
    const [current, setCurrent] = useState(0);
 
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % SLIDES.length);
        }, INTERVAL);
        return () => clearInterval(timer);
    }, []);
 
    return (
        <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden">
            {/* Background Carousel */}
            <div className="absolute inset-0 z-0">
                {SLIDES.map((src, index) => (
                    <img
                        key={src}
                        src={src}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-[2000ms] ease-in-out"
                        style={{ opacity: current === index ? 1 : 0 }}
                    />
                ))}
 
                {/* Gradient Overlay for readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#5D6166]/90 via-[#143c63]/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#66545E] via-transparent to-transparent opacity-80" />
            </div>
 
            {/* Subtle Satellite Orbit Graphic */}
            <div className="absolute top-20 right-20 opacity-20 hidden lg:block animate-pulse-slow">
                <svg width="400" height="400" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="200" cy="200" r="199" stroke="white" strokeWidth="1" strokeDasharray="8 8" />
                    <circle cx="200" cy="200" r="150" stroke="white" strokeWidth="1" strokeDasharray="4 4" />
                    <circle cx="200" cy="200" r="100" stroke="white" strokeWidth="1" />
                </svg>
            </div>
 
            <div className="container mx-auto px-4 md:px-6 relative z-10 pt-20">
                <div className="max-w-3xl">
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 20,
                        }}
                        animate={{
                            opacity: 1,
                            y: 0,
                        }}
                        transition={{
                            duration: 0.8,
                        }}
                    >
                        <h1 className="text-5xl md:text-7xl font-title font-bold text-white leading-tight mb-6">
                            Bem-vindo ao <br />
                            <span className="text-[#16a9d6]">TECH-GEST: BAI</span>
                        </h1>
 
                        <p className="text-lg md:text-xl text-stone-200 mb-8 max-w-2xl leading-relaxed">
                            Aplicação Estratégica de Geointelogência, Conectividade e Apoio à Tomada de Decisão
                        </p>
 
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="group">
                                <a className="flex items-center" href="https://gedae.ggpen.gov.ao/tech-gest-bai" rel="noopener noreferrer">
                                    Explorar
                                    <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                                </a>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </div>
 
            {/* Indicadores do carrossel */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-3">
                {SLIDES.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrent(index)}
                        className={`h-2 rounded-full transition-all duration-500 ${
                            current === index ? "w-8 bg-[#16a9d6]" : "w-2 bg-white/40 hover:bg-white/60"
                        }`}
                        aria-label={`Ir para imagem ${index + 1}`}
                    />
                ))}
            </div>
        </section>
    );
}
