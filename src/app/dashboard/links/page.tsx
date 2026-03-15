"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Plus, Link2, QrCode, MoreVertical, ExternalLink } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

export default function LinksPage() {
  const [open, setOpen] = useState(false)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    price: "",
    currency: "XOF"
  })

  const handleCreateLink = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement link creation with Supabase
    console.log("Create link:", formData)
    setOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-secondary/20">
      <DashboardSidebar />

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold mb-2">Mes liens de paiement</h1>
              <p className="text-muted-foreground">Créez et gérez vos liens de paiement</p>
            </div>

            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold">
                  <Plus className="w-4 h-4 mr-2" />
                  Nouveau lien
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Créer un lien de paiement</DialogTitle>
                  <DialogDescription>
                    Remplissez les informations de votre service ou produit
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleCreateLink} className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Titre du service</Label>
                    <Input
                      id="title"
                      placeholder="Ex: Logo Design Professionnel"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Décrivez votre service..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={4}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="price">Prix</Label>
                      <Input
                        id="price"
                        type="number"
                        placeholder="25000"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="currency">Devise</Label>
                      <select
                        id="currency"
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        value={formData.currency}
                        onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                      >
                        <option value="XOF">FCFA (XOF)</option>
                        <option value="USD">USD</option>
                        <option value="EUR">EUR</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4">
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1"
                      onClick={() => setOpen(false)}
                    >
                      Annuler
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1 bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold"
                    >
                      Créer
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>

          <Card className="p-6 border-2">
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="w-16 h-16 rounded-full bg-kash-mint/10 flex items-center justify-center mb-4">
                <Link2 className="w-8 h-8 text-kash-mint" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Aucun lien de paiement</h3>
              <p className="text-muted-foreground mb-6 max-w-md">
                Créez votre premier lien de paiement pour commencer à recevoir des paiements de vos clients
              </p>
              <Button
                className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold"
                onClick={() => setOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Créer mon premier lien
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
