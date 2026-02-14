import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-black text-white py-24 border-t border-white/5">
            <div className="container mx-auto px-4 md:px-6 text-center">
                <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-[12vw] leading-none font-serif font-bold text-[#1a1a1a] select-none"
                >
                    JORGE RADA
                </motion.h1>
                <div className="flex flex-col md:flex-row justify-between items-center mt-12 text-zinc-500 text-sm font-sans uppercase tracking-widest">
                    <p>© {new Date().getFullYear()} Studio Legale.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-[#C6A87C] transition-colors">Aviso de Privacidad</a>
                        <a href="#" className="hover:text-[#C6A87C] transition-colors">Términos</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}