import Link from "next/link"
import { Zap } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="bg-kash-mint rounded-lg p-1.5">
                <Zap className="w-5 h-5 text-kash-dark" />
              </div>
              <span className="font-bold text-xl">KashLink</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Solution de paiement simple pour freelances et créateurs africains.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Produit</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#features" className="text-muted-foreground hover:text-kash-mint transition-colors">
                  Fonctionnalités
                </Link>
              </li>
              <li>
                <Link href="#pricing" className="text-muted-foreground hover:text-kash-mint transition-colors">
                  Tarifs
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-kash-mint transition-colors">
                  Documentation
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Entreprise</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-kash-mint transition-colors">
                  À propos
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-kash-mint transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-kash-mint transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Légal</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#" className="text-muted-foreground hover:text-kash-mint transition-colors">
                  Confidentialité
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-kash-mint transition-colors">
                  Conditions d'utilisation
                </Link>
              </li>
              <li>
                <Link href="#" className="text-muted-foreground hover:text-kash-mint transition-colors">
                  Mentions légales
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2026 KashLink. Tous droits réservés.
          </p>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <span>Propulsé par Flutterwave</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
