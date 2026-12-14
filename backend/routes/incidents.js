const express = require('express');
const router = express.Router();
const Incident = require('../models/Incident');

// Escape special regex characters so user search input never crashes RegExp
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// GET /api/incidents — filter by status, severity, and search (title or service)
router.get('/', async (req, res) => {
  const filter = {};

  if (req.query.status) filter.status = req.query.status;
  if (req.query.severity) filter.severity = req.query.severity;

  if (req.query.title?.trim() || req.query.service?.trim()) {
    filter.$or = [];
    if (req.query.title?.trim()) {
      const regex = new RegExp(escapeRegex(req.query.title.trim()), 'i');
      filter.$or.push({ title: regex });
    }
    if (req.query.service?.trim()) {
      const regex = new RegExp(escapeRegex(req.query.service.trim()), 'i');
      filter.$or.push({ service: regex });
    }
  }

  try {
    const incidents = await Incident.find(filter).sort({ createdAt: -1 });
    res.json(incidents);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/incidents/:id
router.get('/:id', async (req, res) => {
  try {
    const incident = await Incident.findById(req.params.id);
    if (!incident) {
      return res.status(404).json({ success: false, message: 'Incident not found' });
    }
    res.json(incident);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/incidents
router.post('/', async (req, res) => {
  if (!req.body || typeof req.body !== 'object') {
    return res.status(400).json({ success: false, message: 'Invalid request body' });
  }

  const incident = new Incident({
    title: req.body.title,
    description: req.body.description,
    service: req.body.service,
    severity: req.body.severity || 'Medium',
    status: req.body.status || 'Open',
    reportedBy: req.body.reportedBy || 'DevOps Team'
  });

  try {
    const saved = await incident.save();
    res.status(201).json(saved);
  } catch (err) {
    return res.status(400).json({ success: false, message: err.message });
  }
});

// PATCH /api/incidents/:id — whitelist editable fields & run schema validators
router.patch('/:id', async (req, res) => {
  const allowedFields = ['title', 'description', 'service', 'severity', 'status', 'reportedBy'];
  const updates = {};

  // Copy only provided fields that belong to allowed fields
  if (req.body !== undefined && typeof req.body === 'object') {
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }
  }

  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );
    if (!incident) {
      return res.status(404).json({ success: false, message: 'Incident not found' });
    }
    res.json(incident);
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE /api/incidents/:id
router.delete('/:id', async (req, res) => {
  try {
    const incident = await Incident.findByIdAndDelete(req.params.id);
    if (!incident) {
      return res.status(404).json({ success: false, message: 'Incident not found' });
    }
    res.status(204).send();
  } catch (err) {
    return res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;