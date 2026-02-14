import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const items = [
    { id: "01", title: "Defensa Fiscal", desc: "Protección estratégica ante el SAT." },
    { id: "02", title: "Derecho Administrativo", desc: "Resolución de conflictos gubernamentales." },
    { id: "03", title: "Auditorías", desc: "Gestión preventiva y correctiva." },
    { id: "04", title: "Amparos", desc: "Defensa de derechos constitucionales." }
];

export function Features() {
    return (
        <section id="features" className="py-32 bg-[#030303] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-white/10 pb-8">
                    <h2 className="text-4xl md:text-6xl font-serif text-white">
                        Áreas de <span className="text-[#C6A87C] italic">Práctica</span>
                    </h2>
                    <p className="text-zinc-500 font-mono text-sm mt-4 md:mt-0">
                        ESPECIALIZACIÓN JURÍDICA
                    </p>
                </div>

                <div className="flex flex-col">
                    {items.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative border-b border-white/10 hover:border-[#C6A87C] transition-colors duration-500"
                        >
                            <div className="flex flex-col md:flex-row items-baseline py-10 md:py-14 px-4 cursor-default">
                                <span className="text-[#C6A87C] font-mono text-sm md:text-base mr-8 md:mr-32 opacity-50 group-hover:opacity-100 transition-opacity">
                                    /{item.id}
                                </span>
                                <h3 className="text-2xl md:text-5xl font-serif text-zinc-300 group-hover:text-white transition-colors flex-1">
                                    {item.title}
                                </h3>
                                <p className="text-zinc-500 group-hover:text-[#C6A87C] transition-colors mt-4 md:mt-0 max-w-xs text-sm md:text-base">
                                    {item.desc}
                                </p>
                                <ArrowUpRight className="w-6 h-6 text-[#C6A87C] opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-2 group-hover:-translate-y-2 ml-4" />
                            </div>
                            <div className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#C6A87C] group-hover:w-full transition-all duration-700 ease-in-out" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}