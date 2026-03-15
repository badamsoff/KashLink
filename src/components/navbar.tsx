"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Zap } from "lucide-react"
import { motion } from "framer-motion"

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/40"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-kash-mint rounded-lg p-1.5 group-hover:scale-110 transition-transform">
            <Zap className="w-5 h-5 text-kash-dark" />
          </div>
          <span className="font-bold text-xl">KashLink</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link href="#features" className="text-sm font-medium hover:text-kash-mint transition-colors">
            Fonctionnalités
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium hover:text-kash-mint transition-colors">
            Comment ça marche
          </Link>
          <Link href="#pricing" className="text-sm font-medium hover:text-kash-mint transition-colors">
            Tarifs
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/auth/login">
            <Button variant="ghost" className="hover:bg-kash-mint/10 hover:text-kash-mint">
              Connexion
            </Button>
          </Link>
          <Link href="/auth/signup">
            <Button className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold">
              Commencer
            </Button>
          </Link>
        </div>
      </div>
    </motion.nav>
  )
}
