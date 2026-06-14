const express = require('express')
const router = express.Router()
const { createClient } = require('@supabase/supabase-js')

const supabaseUrl = process.env.SUPABASE_URL
const supabaseKey = process.env.SUPABASE_KEY

console.log('URL:', supabaseUrl)
console.log('KEY:', supabaseKey ? 'found' : 'missing')

const supabase = createClient(supabaseUrl, supabaseKey)

// Get all items
router.get('/', async (req, res) => {
  const { data, error } = await supabase.from('inventory').select('*')
  if (error) return res.status(400).json({ error: error.message })
  res.json(data)
})

// Add item
router.post('/', async (req, res) => {
  const { name, category, quantity, price, min_quantity } = req.body
  const { error } = await supabase.from('inventory').insert({ name, category, quantity, price, min_quantity })
  if (error) return res.status(400).json({ error: error.message })
  res.json({ message: 'Item added!' })
})

// Update item
router.put('/:id', async (req, res) => {
  const { name, category, quantity, price, min_quantity } = req.body
  const { error } = await supabase.from('inventory').update({ name, category, quantity, price, min_quantity }).eq('id', req.params.id)
  if (error) return res.status(400).json({ error: error.message })
  res.json({ message: 'Item updated!' })
})

// Delete item
router.delete('/:id', async (req, res) => {
  const { error } = await supabase.from('inventory').delete().eq('id', req.params.id)
  if (error) return res.status(400).json({ error: error.message })
  res.json({ message: 'Item deleted!' })
})

module.exports = router