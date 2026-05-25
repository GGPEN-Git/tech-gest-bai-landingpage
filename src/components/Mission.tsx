import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
 
export function Mission() {
    return (
        <section id="mission" className="py-20 md:py-32 bg-stone-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
                    {/* Image Grid */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            x: -20,
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                        }}
                        viewport={{
                            once: true,
                        }}
                        transition={{
                            duration: 0.8,
                        }}
                        className="relative"
                    >
                        <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl" id="usmore">
                            <img
                                src="torreBAI01.jpeg"
                                alt="Sede do BAI"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Decorative element — agora no azul da marca */}
                        <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#16a9d6]/10 rounded-full -z-10" />
                        <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-[#143c63]/10 rounded-full -z-10 hidden md:block" />
                    </motion.div>
 
                    {/* Content */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            x: 20,
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                        }}
                        viewport={{
                            once: true,
                        }}
                        transition={{
                            duration: 0.8,
                            delay: 0.2,
                        }}
                    >
                        <h2 className="text-[#143c63] font-bold text-sm tracking-widest uppercase mb-4">
                            Sobre a Plataforma
                        </h2>
                        <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#000] mb-6 leading-tight">
                            Transformação Digital, <span className="text-[#143c63]">Gestão de Infraestruturas</span> e Mitigação de Risco
                        </h3>
                        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                            O TECH-GEST: BAI é uma solução avançada baseada em imagens de satélite e dados geoespaciais que visa dar suporte
                            aos três eixos (Expansão, Validação e Prospecção) de operação e expansão definidos para impulsionar a captação
                            de clientes e a eficiência da rede de atendimento.
                        </p>
 
                        <div className="space-y-3">
                            <p className="text-lg text-slate-600 leading-relaxed flex gap-2">
                                <span className="text-[#16a9d6] font-bold">&bull;</span>
                                <span>
                                    <span className="font-semibold text-[#143c63]">Expansão:</span> Aumentar a cobertura financeira em regiões sem acesso.
                                </span>
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed flex gap-2">
                                <span className="text-[#16a9d6] font-bold">&bull;</span>
                                <span>
                                    <span className="font-semibold text-[#143c63]">Validação:</span> Melhorar a precisão dos dados geoespaciais e logística.
                                </span>
                            </p>
                            <p className="text-lg text-slate-600 leading-relaxed flex gap-2">
                                <span className="text-[#16a9d6] font-bold">&bull;</span>
                                <span>
                                    <span className="font-semibold text-[#143c63]">Prospecção:</span> Identificar áreas comerciais com alto potencial de lucro.
                                </span>
                            </p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
 
