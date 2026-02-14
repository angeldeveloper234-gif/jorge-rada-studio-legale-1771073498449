import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const plans = [
    { title: "Asesoría", price: "Inicial", features: ["Evaluación de Caso", "Revisión de Documentos", "Estrategia Preliminar"] },
    { title: "Defensa", price: "Integral", features: ["Representación Legal", "Gestión de Trámites", "Soporte Continuo"], highlight: true },
    { title: "Iguala", price: "Corporativa", features: ["Auditoría Permanente", "Asesoría Ilimitada", "Prioridad Alta"] }
];

export function Pricing() {
    return (
        <section id="pricing" className="py-32 bg-[#030303] text-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-6xl font-serif mb-4">Membresías y <span className="text-[#C6A87C]">Honorarios</span></h2>
                    <p className="text-zinc-500 font-sans">Transparencia y valor en cada etapa procesal.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {plans.map((plan, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className={`relative p-8 md:p-12 flex flex-col border transition-all duration-300 ${plan.highlight
                                ? "bg-[#080808] border-[#C6A87C] shadow-[0_0_30px_rgba(198,168,124,0.1)]"
                                : "bg-transparent border-white/10 hover:border-white/20"
                                }`}
                        >
                            <div className="mb-8">
                                <h3 className={`text-lg font-sans uppercase tracking-widest mb-2 ${plan.highlight ? "text-[#C6A87C]" : "text-zinc-400"}`}>
                                    {plan.title}
                                </h3>
                                <div className="text-4xl font-serif font-bold">{plan.price}</div>
                            </div>

                            <ul className="space-y-6 mb-12 flex-1">
                                {plan.features.map((f, j) => (
                                    <li key={j} className="flex items-start gap-3 text-zinc-300 font-sans font-light">
                                        <Check className="w-5 h-5 text-[#C6A87C] shrink-0" />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <Button
                                className={`w-full rounded-none py-6 uppercase tracking-wider ${plan.highlight 
                                    ? "bg-[#C6A87C] text-black hover:bg-white" 
                                    : "bg-transparent border border-white/20 text-white hover:bg-white hover:text-black"}`}
                            >
                                Solicitar
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}