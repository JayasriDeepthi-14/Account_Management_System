import bcrypt from "bcryptjs"
import { supabase } from "../config/supabaseClient.js"
import { generateToken } from "../utils/generateToken.js"

export const signup = async (req, res) => {

  const { name, email, password } = req.body

  const hashed = await bcrypt.hash(password, 10)

  const { data, error } = await supabase
    .from("account_users")
    .insert([{ name, email, password: hashed, balance: 10000 }])
    .select()
    .single()

  if (error) return res.status(400).json(error)

  const token = generateToken(data)

  res.json({ token, user: data })
}

export const login = async (req, res) => {

  const { email, password } = req.body

  const { data: user } = await supabase
    .from("account_users")
    .select("*")
    .eq("email", email)
    .single()

  if (!user) return res.status(404).json({ message: "User not found" })

  const match = await bcrypt.compare(password, user.password)

  if (!match) return res.status(400).json({ message: "Wrong password" })

  const token = generateToken(user)

  res.json({ token, user })
}