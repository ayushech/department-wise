const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');

const DATA_FILE = path.join(__dirname, '../data/achievements.json');

// Helper function to read data
async function readData() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        // If file doesn't exist or is empty, return empty array
        return [];
    }
}

// Helper function to write data
async function writeData(data) {
    await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

// GET all achievements
router.get('/', async (req, res) => {
    try {
        const achievements = await readData();
        // Sort by date descending
        achievements.sort((a, b) => new Date(b.date) - new Date(a.date));
        res.json(achievements);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST new achievement
router.post('/', async (req, res) => {
    try {
        const achievements = await readData();
        const newAchievement = {
            _id: crypto.randomUUID(), // Generate unique ID
            title: req.body.title,
            description: req.body.description,
            date: req.body.date,
            department: req.body.department,
            category: req.body.category,
            createdAt: new Date().toISOString()
        };

        achievements.push(newAchievement);
        await writeData(achievements);
        res.status(201).json(newAchievement);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// PUT update achievement
router.put('/:id', async (req, res) => {
    try {
        const achievements = await readData();
        const index = achievements.findIndex(a => a._id === req.params.id);

        if (index === -1) {
            return res.status(404).json({ message: 'Achievement not found' });
        }

        // Update achievement while preserving _id and createdAt
        achievements[index] = {
            ...achievements[index],
            title: req.body.title,
            description: req.body.description,
            date: req.body.date,
            department: req.body.department,
            category: req.body.category
        };

        await writeData(achievements);
        res.json(achievements[index]);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// DELETE achievement
router.delete('/:id', async (req, res) => {
    try {
        const achievements = await readData();
        const filteredAchievements = achievements.filter(a => a._id !== req.params.id);

        if (filteredAchievements.length === achievements.length) {
            return res.status(404).json({ message: 'Achievement not found' });
        }

        await writeData(filteredAchievements);
        res.json({ message: 'Achievement deleted' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;

