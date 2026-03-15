"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DashboardLayout } from "@/components/dashboard-layout"
import {
  Wallet,
  Link2,
  Receipt,
  TrendingUp,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Clock
} from "lucide-react"
import { useAuth } from "@/lib/auth-context"
import {
  getUserPaymentLinks,
  getUserTransactions,
  getUserStats,
  formatCurrency,
  PaymentLink,
  Transaction
} from "@/lib/store"
import Link from "next/link"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts"

// Mock chart data for demo
const chartData = [
  { name: "Lun", amount: 0 },
  { name: "Mar", amount: 0 },
  { name: "Mer", amount: 0 },
  { name: "Jeu", amount: 0 },
  { name: "Ven", amount: 0 },
  { name: "Sam", amount: 0 },
  { name: "Dim", amount: 0 },
]

export default function DashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalLinks: 0,
    activeLinks: 0,
    totalTransactions: 0,
    completedTransactions: 0,
    pendingTransactions: 0,
    conversionRate: 0
  })
  const [recentLinks, setRecentLinks] = useState<PaymentLink[]>([])
  const [recentTransactions, setRecentTransactions] = useState<Transaction[]>([])

  useEffect(() => {
    if (user) {
      const userStats = getUserStats(user.id)
      setStats(userStats)

      const links = getUserPaymentLinks(user.id)
      setRecentLinks(links.slice(0, 5))

      const transactions = getUserTransactions(user.id)
      setRecentTransactions(transactions.slice(0, 5))
    }
  }, [user])

  const statCards = [
    {
      title: "Revenus totaux",
      value: formatCurrency(stats.totalRevenue, "XOF"),
      icon: Wallet,
      trend: stats.completedTransactions > 0 ? `+${stats.completedTransactions} transactions` : "0 transaction",
      trendUp: stats.completedTransactions > 0,
      color: "text-kash-mint",
      bgColor: "bg-kash-mint/10"
    },
    {
      title: "Liens actifs",
      value: stats.activeLinks.toString(),
      icon: Link2,
      trend: `${stats.totalLinks} total`,
      trendUp: true,
      color: "text-blue-500",
      bgColor: "bg-blue-500/10"
    },
    {
      title: "Transactions",
      value: stats.totalTransactions.toString(),
      icon: Receipt,
      trend: `${stats.pendingTransactions} en attente`,
      trendUp: stats.totalTransactions > 0,
      color: "text-purple-500",
      bgColor: "bg-purple-500/10"
    },
    {
      title: "Taux de conversion",
      value: `${stats.conversionRate}%`,
      icon: TrendingUp,
      trend: `${stats.totalLinks} vues`,
      trendUp: stats.conversionRate > 0,
      color: "text-orange-500",
      bgColor: "bg-orange-500/10"
    }
  ]

  return (
    <DashboardLayout
      title="Vue générale"
      subtitle={`Bienvenue, ${user?.name || "Utilisateur"}`}
    >
      {/* Quick Action */}
      <div className="mb-8">
        <Card className="p-6 bg-gradient-to-r from-kash-dark to-slate-800 text-white border-0">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-2">Commencez à recevoir des paiements</h2>
              <p className="text-white/70 max-w-md">
                Créez votre premier lien de paiement et partagez-le avec vos clients en quelques secondes.
              </p>
            </div>
            <Link href="/dashboard/links">
              <Button className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90 font-semibold">
                <Plus className="w-4 h-4 mr-2" />
                Créer un lien
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat) => (
          <Card key={stat.title} className="p-6 border-2 hover:shadow-lg hover:border-kash-mint/20 transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl ${stat.bgColor} flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              {stat.trendUp ? (
                <ArrowUpRight className="w-5 h-5 text-green-500" />
              ) : (
                <ArrowDownRight className="w-5 h-5 text-muted-foreground" />
              )}
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">{stat.title}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.trend}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card className="p-6 border-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-lg">Revenus cette semaine</h3>
            <Badge variant="secondary" className="bg-kash-mint/10 text-kash-mint">
              7 derniers jours
            </Badge>
          </div>

          {stats.totalRevenue > 0 ? (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#99FFCC" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#99FFCC" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#666" />
                  <YAxis stroke="#666" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#0F172A",
                      border: "1px solid #333",
                      borderRadius: "8px"
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="amount"
                    stroke="#99FFCC"
                    fillOpacity={1}
                    fill="url(#colorAmount)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <TrendingUp className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Aucune donnée pour le moment</p>
                <p className="text-sm">Les statistiques apparaîtront après vos premières transactions</p>
              </div>
            </div>
          )}
        </Card>

        {/* Recent Links */}
        <Card className="p-6 border-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-semibold text-lg">Liens récents</h3>
            <Link href="/dashboard/links">
              <Button variant="ghost" size="sm" className="text-kash-mint hover:text-kash-mint hover:bg-kash-mint/10">
                Voir tout
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          {recentLinks.length > 0 ? (
            <div className="space-y-4">
              {recentLinks.map((link) => (
                <div
                  key={link.id}
                  className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  {link.image_url ? (
                    <div className="w-12 h-12 rounded-lg overflow-hidden">
                      <img
                        src={link.image_url}
                        alt={link.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-12 h-12 rounded-lg bg-kash-mint/10 flex items-center justify-center">
                      <Link2 className="w-5 h-5 text-kash-mint" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{link.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {formatCurrency(link.price, link.currency)}
                    </p>
                  </div>
                  <Badge
                    variant={link.is_active ? "default" : "secondary"}
                    className={link.is_active ? "bg-green-500/10 text-green-500 border-green-500/20" : ""}
                  >
                    {link.is_active ? "Actif" : "Inactif"}
                  </Badge>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 rounded-full bg-kash-mint/10 flex items-center justify-center mb-4">
                <Link2 className="w-8 h-8 text-kash-mint" />
              </div>
              <p className="text-muted-foreground mb-4">Aucun lien créé</p>
              <Link href="/dashboard/links">
                <Button
                  size="sm"
                  className="bg-kash-mint text-kash-dark hover:bg-kash-mint/90"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Créer un lien
                </Button>
              </Link>
            </div>
          )}
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card className="mt-6 p-6 border-2">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-semibold text-lg">Transactions récentes</h3>
          <Link href="/dashboard/transactions">
            <Button variant="ghost" size="sm" className="text-kash-mint hover:text-kash-mint hover:bg-kash-mint/10">
              Voir tout
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </Link>
        </div>

        {recentTransactions.length > 0 ? (
          <div className="space-y-4">
            {recentTransactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  tx.status === "completed" ? "bg-green-500/10" :
                  tx.status === "pending" ? "bg-yellow-500/10" : "bg-red-500/10"
                }`}>
                  <Receipt className={`w-5 h-5 ${
                    tx.status === "completed" ? "text-green-500" :
                    tx.status === "pending" ? "text-yellow-500" : "text-red-500"
                  }`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    {tx.customer_name || tx.customer_email || "Client"}
                  </p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    {new Date(tx.created_at).toLocaleDateString("fr-FR")}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{formatCurrency(tx.amount, tx.currency)}</p>
                  <Badge
                    variant="secondary"
                    className={
                      tx.status === "completed" ? "bg-green-500/10 text-green-500" :
                      tx.status === "pending" ? "bg-yellow-500/10 text-yellow-500" :
                      "bg-red-500/10 text-red-500"
                    }
                  >
                    {tx.status === "completed" ? "Complété" :
                     tx.status === "pending" ? "En attente" : "Échoué"}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-32 text-muted-foreground">
            <div className="text-center">
              <Receipt className="w-10 h-10 mx-auto mb-2 opacity-50" />
              <p>Aucune transaction pour le moment</p>
            </div>
          </div>
        )}
      </Card>
    </DashboardLayout>
  )
}
