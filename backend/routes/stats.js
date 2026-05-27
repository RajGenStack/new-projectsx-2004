const express = require('express')
const router = express.Router()
const mongoose = require('mongoose')

const visitorSchema = new mongoose.Schema({
  page: { type: String, default: 'home' },
  ip: String,
  userAgent: String,
  visitedAt: { type: Date, default: Date.now }
})
const Visitor = mongoose.models.Visitor || mongoose.model('Visitor', visitorSchema)

const statsSchema = new mongoose.Schema({
  key: { type: String, unique: true },
  count: { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now }
})
const Stats = mongoose.models.Stats || mongoose.model('Stats', statsSchema)

// Track a visit
router.post('/visit', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.json({ ok: true })
    await Visitor.create({
      ip: req.ip,
      userAgent: req.headers['user-agent'],
      page: req.body.page || 'home'
    })
    await Stats.findOneAndUpdate(
      { key: 'total_visits' },
      { $inc: { count: 1 }, updatedAt: new Date() },
      { upsert: true, new: true }
    )
    res.json({ ok: true })
  } catch (err) {
    res.json({ ok: true })
  }
})

// Get stats
router.get('/', async (req, res) => {
  try {
    if (mongoose.connection.readyState !== 1) return res.json({ visits: 0, downloads: 0 })
    const [visits, downloads] = await Promise.all([
      Stats.findOne({ key: 'total_visits' }),
      Stats.findOne({ key: 'resume_downloads' })
    ])
    res.json({
      visits: visits?.count || 0,
      downloads: downloads?.count || 0
    })
  } catch {
    res.json({ visits: 0, downloads: 0 })
  }
})

module.exports = router
