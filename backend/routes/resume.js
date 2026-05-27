const express = require('express')
const router = express.Router()
const path = require('path')
const mongoose = require('mongoose')

// Download counter schema
const statsSchema = new mongoose.Schema({
  key: { type: String, unique: true },
  count: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
})
const Stats = mongoose.models.Stats || mongoose.model('Stats', statsSchema)

router.get('/download', async (req, res) => {
  try {
    // Increment download counter in MongoDB
    if (mongoose.connection.readyState === 1) {
      await Stats.findOneAndUpdate(
        { key: 'resume_downloads' },
        { $inc: { count: 1 }, updatedAt: new Date() },
        { upsert: true, new: true }
      )
    }

    const filePath = path.join(__dirname, '../assets/Rajan-Kumar-2026.pdf')
    res.download(filePath, 'Rajan-Kumar-2026.pdf', (err) => {
      if (err) {
        console.error('Resume download error:', err)
        res.status(404).json({ error: 'Resume not found' })
      }
    })
  } catch (err) {
    console.error('Resume route error:', err)
    res.status(500).json({ error: 'Server error' })
  }
})

router.get('/count', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      return res.json({ count: 0 })
    }
    const stat = await Stats.findOne({ key: 'resume_downloads' })
    res.json({ count: stat?.count || 0 })
  } catch {
    res.json({ count: 0 })
  }
})

module.exports = router
