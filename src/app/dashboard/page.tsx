"use client"

import { Card } from "@/components/ui/card"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Wallet, Link2, Receipt, TrendingUp } from "lucide-react"

const stats = [
  {
    title: "Revenus totaux",
    value: "0 FCFA",
    icon: Wallet,
    trend: "+0%",
    color: "text-kash-mint"
  },
  {
    title: "Liens actifs",
    value: "0",
    icon: Link2,
    trend: "0 total",
    color: "text-blue-500"
  },
  {
    title: "Transactions",
    value: "0",
    icon: Receipt,
    trend: "Ce mois",
    color: "text-purple-500"
  },
  {
    title: "Taux de conversion",
    value: "0%",
    icon: TrendingUp,
    trend: "0 vues",
    color: "text-orange-500"
  }
]

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen bg-secondary/20">
      <DashboardSidebar />

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Vue générale</h1>
            <p className="text-muted-foreground">Bienvenue sur votre tableau de bord KashLink</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat) => (
              <Card key={stat.title} className="p-6 border-2 hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-secondary flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-sm text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.trend}</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <Card className="p-6 border-2">
              <h3 className="font-semibold text-lg mb-4">Activité récente</h3>
              <div className="flex items-center justify-center h-64 text-muted-foreground">
                <p>Aucune activité pour le moment</p>
              </div>
            </Card>

            <Card className="p-6 border-2">
              <h3 className="font-semibold text-lg mb-4">Liens populaires</h3>
              <div className="flex items-center justify-center h-64 text-muted-foreground">
                <p>Créez votre premier lien de paiement</p>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
