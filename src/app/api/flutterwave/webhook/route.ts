import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Verify webhook signature
    const signature = request.headers.get('verif-hash')
    const secretHash = process.env.FLUTTERWAVE_SECRET_HASH

    if (signature !== secretHash) {
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 401 }
      )
    }

    const { event, data } = body

    // Handle successful payment
    if (event === 'charge.completed' && data.status === 'successful') {
      const { tx_ref, amount, currency, customer, id } = data

      // Update transaction in database
      const { error } = await supabase
        .from('transactions')
        .update({
          status: 'completed',
          flutterwave_transaction_id: id,
          customer_email: customer.email,
          customer_name: customer.name,
          updated_at: new Date().toISOString()
        })
        .eq('reference', tx_ref)

      if (error) {
        console.error('Error updating transaction:', error)
        return NextResponse.json(
          { error: 'Database error' },
          { status: 500 }
        )
      }

      console.log('Payment processed successfully:', tx_ref)
    }

    return NextResponse.json({ status: 'success' })
  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
