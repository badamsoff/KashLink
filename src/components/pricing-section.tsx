"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Gratuit",
    price: "0",
    description: "Pour commencer et tester la plateforme",
    features: [
      "5 liens de paiement",
      "Paiements illimités",
      "QR codes automatiques",
      "Tableau de bord basique",
      "Support par email"
    ],
    cta: "Commencer gratuitement",
    popular: false
  },
  {
    name: "Premium",
    price: "5 000",
    description: "Pour les professionnels qui veulent aller plus loin",
    features: [
      "Liens de paiement illimités",
      "Paiements illimités",
      "QR codes personnalisés",
      "Statistiques avancées",
      "Génération d'affiches",
      "Support prioritaire",
      "Export des données",
      "Domaine personnalisé"
    ],
    cta: "Passer à Premium",
    popular: true
  }
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Tarifs simples et transparents</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choisissez le plan qui correspond à vos besoins. Changez à tout moment.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              whileHover={{ y: -5 }}
            >
              <Card className={`p-8 h-full relative ${plan.popular ? 'border-2 border-kash-mint shadow-xl' : 'border-2'}`}>
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <div className="bg-kash-mint text-kash-dark px-4 py-1 rounded-full text-sm font-semibold">
                      Populaire
                    </div>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm">{plan.description}</p>
                </div>

                <div className="mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl font-bold">{plan.price}</span>
                    {plan.price !== "0" && (
                      <span className="text-muted-foreground">FCFA/mois</span>
                    )}
                  </div>
                </div>

                <Link href="/auth/signup" className="block mb-6">
                  <Button
                    className={`w-full h-12 font-semibold ${
                      plan.popular
                        ? 'bg-kash-mint text-kash-dark hover:bg-kash-mint/90'
                        : 'bg-primary text-primary-foreground hover:bg-primary/90'
                    }`}
                  >
                    {plan.cta}
                  </Button>
                </Link>

                <div className="space-y-3">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-kash-mint/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-kash-mint" />
                      </div>
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-muted-foreground mt-8 text-sm"
        >
          Les frais de transaction Flutterwave s'appliquent selon leurs tarifs standard.
        </motion.p>
      </div>
    </section>
  )
}
