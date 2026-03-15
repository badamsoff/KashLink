"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/40"
    >
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="group">
          <Logo size="md" className="group-hover:scale-105 transition-transform" />
        </Link>

        {/* Desktop Navigation */}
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

        <div className="hidden md:flex items-center gap-3">
          <Link href="/auth/login">
            <Button variant="ghost" className="hover:bg-kash-mint/10 hover:text-kash-mint">
              Connexion
            </Button>
          </Link>
          <Link href="/auth/signup">
            <Button className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold">
              Commencer gratuitement
            </Button>
          </Link>
        </div>

        {/* Mobile menu button */}
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-background border-b border-border p-4"
        >
          <div className="flex flex-col gap-4">
            <Link
              href="#features"
              className="text-sm font-medium hover:text-kash-mint transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Fonctionnalités
            </Link>
            <Link
              href="#how-it-works"
              className="text-sm font-medium hover:text-kash-mint transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Comment ça marche
            </Link>
            <Link
              href="#pricing"
              className="text-sm font-medium hover:text-kash-mint transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Tarifs
            </Link>
            <div className="flex flex-col gap-2 pt-4 border-t border-border">
              <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                <Button variant="outline" className="w-full">
                  Connexion
                </Button>
              </Link>
              <Link href="/auth/signup" onClick={() => setIsOpen(false)}>
                <Button className="w-full bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold">
                  Commencer gratuitement
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </motion.nav>
  )
}
