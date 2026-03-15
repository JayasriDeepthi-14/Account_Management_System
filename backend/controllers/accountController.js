import { supabase } from "../config/supabaseClient.js"

export const getBalance = async (req, res) => {

  const { data } = await supabase
    .from("account_users")
    .select("balance")
    .eq("id", req.user.id)
    .single()

  res.json(data)
}

export const getUsers = async (req, res) => {

  const { data } = await supabase
    .from("account_users")
    .select("id,name")

  res.json(data)
}

export const getStatement = async (req, res) => {

  const { data } = await supabase
    .from("account_transactions")
    .select("*")
    .or(`sender_id.eq.${req.user.id},receiver_id.eq.${req.user.id}`)
    .order("created_at", { ascending: false })

  res.json(data)
}

export const transferMoney = async (req, res) => {

  const { receiver_id, amount } = req.body

  const { data: sender } = await supabase
    .from("account_users")
    .select("*")
    .eq("id", req.user.id)
    .single()

  if (sender.balance < amount)
    return res.status(400).json({ message: "Insufficient balance" })

  const { data: receiver } = await supabase
    .from("account_users")
    .select("*")
    .eq("id", receiver_id)
    .single()

  await supabase
    .from("account_users")
    .update({ balance: sender.balance - amount })
    .eq("id", sender.id)

  await supabase
    .from("account_users")
    .update({ balance: receiver.balance + amount })
    .eq("id", receiver.id)

  await supabase.from("account_transactions").insert([
    {
      sender_id: sender.id,
      receiver_id,
      amount,
      transaction_type: "debit"
    },
    {
      sender_id: sender.id,
      receiver_id,
      amount,
      transaction_type: "credit"
    }
  ])

  res.json({ message: "Transfer successful" })
}