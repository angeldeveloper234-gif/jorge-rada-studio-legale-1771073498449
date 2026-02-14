import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, Phone, Mail } from "lucide-react";

const schema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
    email: z.string().email("Email inválido"),
    phone: z.string().min(10, "Teléfono requerido"),
    message: z.string().min(10, "Mensaje requerido"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
        resolver: zodResolver(schema)
    });

    const onSubmit = async (data: FormData) => {
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert("Mensaje enviado. Nos pondremos en contacto pronto.");
    };

    return (
        <section id="contact" className="py-0 bg-[#030303] text-white border-t border-white/10">
            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[800px]">
                {/* Map Section */}
                <div className="relative h-[400px] md:h-auto bg-zinc-900 overflow-hidden">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3679.379766763784!2d-102.5727999240899!3d22.75129997936496!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x86824e5610667b93%3A0x1b1b1b1b1b1b1b1b!2sZacatecas%2C%20Mexico!5e0!3m2!1sen!2smx!4v1700000000000!5m2!1sen!2smx" 
                        width="100%" 
                        height="100%" 
                        style={{ border: 0, filter: "grayscale(100%) invert(100%) contrast(125%) brightness(75%)" }} 
                        allowFullScreen 
                        loading="lazy" 
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                    <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur p-6 border border-white/10 max-w-xs">
                        <h4 className="font-serif text-xl mb-4 text-[#C6A87C]">Jorge Rada.</h4>
                        <div className="space-y-3 text-sm text-zinc-400 font-sans">
                            <p className="flex items-center gap-3"><MapPin className="w-4 h-4" /> Zacatecas, México</p>
                            <p className="flex items-center gap-3"><Phone className="w-4 h-4" /> +52 492 187 8645</p>
                            <p className="flex items-center gap-3"><Mail className="w-4 h-4" /> asesores.fiscales.zacatecas@gmail.com</p>
                        </div>
                    </div>
                </div>

                {/* Form Section */}
                <div className="p-12 md:p-24 flex flex-col justify-center">
                    <div className="mb-12">
                        <h2 className="text-4xl md:text-5xl font-serif mb-4">Contacto</h2>
                        <p className="text-zinc-500">Inicie su defensa fiscal hoy mismo.</p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
                        <div className="space-y-2">
                            <input
                                {...register("name")}
                                className="w-full bg-transparent border-b border-white/20 px-0 py-4 focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-700 font-serif text-xl"
                                placeholder="Nombre Completo"
                            />
                            {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            <div className="space-y-2">
                                <input
                                    {...register("email")}
                                    className="w-full bg-transparent border-b border-white/20 px-0 py-4 focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-700 font-serif text-xl"
                                    placeholder="Email"
                                />
                                {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                            </div>
                            <div className="space-y-2">
                                <input
                                    {...register("phone")}
                                    className="w-full bg-transparent border-b border-white/20 px-0 py-4 focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-700 font-serif text-xl"
                                    placeholder="Teléfono"
                                />
                                {errors.phone && <span className="text-xs text-red-500">{errors.phone.message}</span>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <textarea
                                {...register("message")}
                                rows={3}
                                className="w-full bg-transparent border-b border-white/20 px-0 py-4 focus:outline-none focus:border-[#C6A87C] transition-colors placeholder:text-zinc-700 font-serif text-xl resize-none"
                                placeholder="Detalles del Caso"
                            />
                            {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                        </div>

                        <Button
                            type="submit"
                            className="w-full md:w-auto bg-white text-black hover:bg-[#C6A87C] rounded-none px-12 py-6 uppercase tracking-widest text-sm font-bold transition-colors"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? "Enviando..." : "Enviar Mensaje"}
                        </Button>
                    </form>
                </div>
            </div>
        </section>
    );
}