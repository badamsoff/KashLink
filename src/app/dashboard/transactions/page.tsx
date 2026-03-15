"use client"

import { Card } from "@/components/ui/card"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Badge } from "@/components/ui/badge"
import { Receipt } from "lucide-react"

export default function TransactionsPage() {
  return (
    <div className="flex min-h-screen bg-secondary/20">
      <DashboardSidebar />

      <main className="flex-1 ml-64 p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">Transactions</h1>
            <p className="text-muted-foreground">Historique de tous vos paiements</p>
          </div>

          <Card className="border-2 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary/50 border-b border-border">
                  <tr>
                    <th className="text-left p-4 font-semibold text-sm">Référence</th>
                    <th className="text-left p-4 font-semibold text-sm">Service</th>
                    <th className="text-left p-4 font-semibold text-sm">Client</th>
                    <th className="text-left p-4 font-semibold text-sm">Montant</th>
                    <th className="text-left p-4 font-semibold text-sm">Statut</th>
                    <th className="text-left p-4 font-semibold text-sm">Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td colSpan={6} className="p-12">
                      <div className="flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 rounded-full bg-kash-mint/10 flex items-center justify-center mb-4">
                          <Receipt className="w-8 h-8 text-kash-mint" />
                        </div>
                        <h3 className="font-semibold text-lg mb-2">Aucune transaction</h3>
                        <p className="text-muted-foreground max-w-md">
                          Vos transactions apparaîtront ici une fois que vous commencerez à recevoir des paiements
                        </p>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </main>
    </div>
  )
}
