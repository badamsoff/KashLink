"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2 } from "lucide-react"

export function HeroSection() {
  return (
    <section className="pt-32 pb-20 px-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-kash-mint/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-kash-mint/5 rounded-full blur-3xl" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-kash-mint/10 border border-kash-mint/20 mb-6">
              <span className="w-2 h-2 bg-kash-mint rounded-full animate-pulse" />
              <span className="text-sm font-medium">Solution de paiement simple</span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Recevez vos paiements avec un{" "}
              <span className="text-kash-mint">simple lien</span>
            </h1>

            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Créez une page de paiement en quelques secondes et partagez-la avec vos clients. Aucune compétence technique requise.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Link href="/auth/signup">
                <Button size="lg" className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold group">
                  Créer mon lien de paiement
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button size="lg" variant="outline" className="border-2">
                  Voir comment ça marche
                </Button>
              </Link>
            </div>

            <div className="flex flex-col gap-3">
              {[
                "Aucun frais d'installation",
                "Configuration en 2 minutes",
                "Support Flutterwave"
              ].map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-kash-mint" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="relative"
          >
            <div className="bg-card border border-border rounded-2xl p-8 shadow-2xl">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-kash-mint/20 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-kash-mint" />
                  </div>
                  <div>
                    <div className="font-semibold">Logo Design Professionnel</div>
                    <div className="text-sm text-muted-foreground">Par Alice Design</div>
                  </div>
                </div>

                <div className="h-px bg-border" />

                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Montant</span>
                    <span className="text-2xl font-bold">25 000 FCFA</span>
                  </div>
                </div>

                <Button className="w-full bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold h-12">
                  Payer maintenant
                </Button>

                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Paiement sécurisé par Flutterwave</span>
                </div>
              </div>
            </div>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-kash-mint/20 rounded-full blur-xl" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-kash-mint/20 rounded-full blur-xl" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
