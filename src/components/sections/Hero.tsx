import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#030303] text-white">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=2070&auto=format&fit=crop" 
                    alt="Legal Background" 
                    className="w-full h-full object-cover opacity-20 grayscale mix-blend-overlay"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#030303] via-transparent to-[#030303]" />
            </div>

            <div className="container px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                {/* Text Content */}
                <div className="flex-1 text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        {/* HTML Headline from Blueprint */}
                        <h1>
                            <span className="block text-white/40 italic text-4xl md:text-5xl mb-4 font-serif">Reinventing</span> 
                            <span className="block text-white font-serif text-6xl md:text-8xl tracking-tighter">FISCAL</span> 
                            <span className="block text-[#C6A87C] ml-0 md:ml-20 font-serif text-6xl md:text-8xl tracking-tighter">DEFENSE</span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-xl text-lg md:text-xl text-zinc-400 mt-8 mb-12 leading-relaxed font-sans font-light border-l-2 border-[#C6A87C] pl-6"
                    >
                        Estrategia Legal y Defensa Administrativa de Alto Nivel en Zacatecas.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Button 
                            size="lg" 
                            className="bg-[#C6A87C] text-black hover:bg-white rounded-none px-8 py-6 text-lg tracking-widest uppercase"
                            onClick={() => window.location.href = '#contact'}
                        >
                            Consulta Inicial
                            <ArrowRight className="ml-2 w-4 h-4" />
                        </Button>
                    </motion.div>
                </div>

                {/* Floating Card / Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="relative hidden md:block"
                >
                    <div className="w-64 h-64 border border-white/10 bg-white/5 backdrop-blur-sm p-8 flex flex-col justify-between">
                        <div className="text-[#C6A87C] font-serif text-4xl">5.0</div>
                        <div className="text-white font-sans text-sm tracking-widest uppercase">
                            Est. 1998 <br/>
                            Review ⭐
                        </div>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#C6A87C]/30 -z-10" />
                </motion.div>
            </div>
        </section>
    );
}