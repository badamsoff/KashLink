import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Types
export interface User {
  id: string
  email: string
  name: string
  created_at: string
}

export interface PaymentLink {
  id: string
  user_id: string
  title: string
  description: string
  price: number
  currency: string
  slug: string
  image_url?: string
  created_at: string
  is_active: boolean
}

export interface Transaction {
  id: string
  user_id: string
  payment_link_id: string
  amount: number
  currency: string
  status: 'pending' | 'completed' | 'failed'
  reference: string
  customer_email?: string
  customer_name?: string
  created_at: string
}
