"use client"

import { motion } from "framer-motion"
import { FileEdit, Share2, Wallet } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: FileEdit,
    title: "Créer un lien",
    description: "Remplissez un formulaire simple avec le nom de votre service, le prix et une description."
  },
  {
    number: "02",
    icon: Share2,
    title: "Partager le lien",
    description: "Partagez votre lien de paiement par WhatsApp, email, SMS ou via un QR code."
  },
  {
    number: "03",
    icon: Wallet,
    title: "Recevoir le paiement",
    description: "Vos clients paient en un clic et vous recevez l'argent directement sur votre compte."
  }
]

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Comment ça marche</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Trois étapes simples pour commencer à recevoir vos paiements
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 relative">
          {/* Connection line */}
          <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-0.5 bg-border" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative"
            >
              <div className="text-center">
                <div className="relative inline-flex items-center justify-center w-32 h-32 mb-6 mx-auto">
                  <div className="absolute inset-0 bg-kash-mint/10 rounded-full" />
                  <div className="absolute inset-4 bg-kash-mint/20 rounded-full" />
                  <div className="relative z-10 w-16 h-16 bg-kash-mint rounded-full flex items-center justify-center">
                    <step.icon className="w-8 h-8 text-kash-dark" />
                  </div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 bg-kash-dark text-kash-mint rounded-full flex items-center justify-center font-bold text-sm border-4 border-background">
                    {step.number}
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
