export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "06b39cc5-ad03-4df8-8cf6-b909023a020e",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "https://calendly.com/", 
    paymentLink: "https://buy.stripe.com/", 
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Chatbot Configuration
    chatbot: {
        webhookUrl: import.meta.env.VITE_N8N_CHAT_WEBHOOK || "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        
        ui: {
            title: "Asistente Legal",
            subtitle: "En línea",
            footerText: "Jorge Rada | Studio Legale",
            primaryColor: "bg-[#C6A87C] hover:bg-[#b0936a]", 
            gradient: "from-[#C6A87C] to-[#8c7350]",
            accentColor: "bg-green-500"
        },
        
        messages: {
            welcome: "Bienvenido a Jorge Rada Studio Legale. ¿En qué podemos asistirle hoy?",
            reset: "Conversación reiniciada.",
            error: "Error de conexión.",
            fallback: "Disculpe, no entendí eso.",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    demoUser: {
        name: "Visitante Demo",
        email: "visitante@demo.com",
        whatsapp: "+524921878645"
    },

    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};