"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Link2, CreditCard, QrCode, BarChart3 } from "lucide-react"

const features = [
  {
    icon: Link2,
    title: "Créer un lien de paiement",
    description: "Générez un lien personnalisé en quelques clics. Ajoutez un titre, un prix et une description."
  },
  {
    icon: CreditCard,
    title: "Recevoir des paiements",
    description: "Acceptez les paiements par carte, mobile money et virement bancaire via Flutterwave."
  },
  {
    icon: QrCode,
    title: "Partager un QR code",
    description: "Chaque lien génère automatiquement un QR code téléchargeable pour vos clients."
  },
  {
    icon: BarChart3,
    title: "Suivre ses transactions",
    description: "Consultez toutes vos transactions en temps réel depuis votre tableau de bord."
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Tout ce dont vous avez besoin</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Une solution complète pour recevoir vos paiements en ligne, simplement et rapidement.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <Card className="p-6 h-full hover:shadow-lg transition-shadow border-2 hover:border-kash-mint/50 bg-card">
                <div className="w-12 h-12 rounded-xl bg-kash-mint/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-kash-mint" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
