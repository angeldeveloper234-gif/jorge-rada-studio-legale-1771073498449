import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    { text: "Atienden muy bien a toda la gente.", author: "Pedro Ibarra Robles" },
    { text: "Excelente servicio.", author: "Arizbet Santoyo" },
    { text: "Excelente profesionalismo de primera.", author: "Ramos Rodriguez Tomaza" }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-32 bg-[#050505] text-white overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    <div className="md:col-span-4">
                        <h2 className="text-5xl md:text-7xl font-serif leading-tight mb-8">
                            Voces <br/> <span className="text-[#C6A87C] italic">Reales.</span>
                        </h2>
                        <div className="w-20 h-1 bg-[#C6A87C] mb-8" />
                        <p className="text-zinc-400 font-sans">
                            La confianza de nuestros clientes es nuestro mayor activo. 
                            Resultados comprobados en Zacatecas.
                        </p>
                    </div>

                    <div className="md:col-span-8 grid grid-cols-1 gap-8">
                        {testimonials.map((t, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.2 }}
                                className="bg-[#0a0a0a] border border-white/5 p-8 md:p-12 relative group hover:border-[#C6A87C]/30 transition-colors"
                            >
                                <Quote className="absolute top-8 right-8 w-12 h-12 text-[#C6A87C]/10 group-hover:text-[#C6A87C]/20 transition-colors" />
                                <p className="text-2xl md:text-4xl font-serif text-zinc-200 mb-8 leading-snug">
                                    "{t.text}"
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-[1px] bg-[#C6A87C]" />
                                    <span className="text-sm font-sans uppercase tracking-widest text-[#C6A87C]">
                                        {t.author}
                                    </span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}