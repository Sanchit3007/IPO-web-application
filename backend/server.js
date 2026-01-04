const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
// Replace 'mongodb://localhost:27017/ipoDB' with your MongoDB Atlas string if using cloud
mongoose.connect('mongodb://127.0.0.1:27017/ipoDB')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// IPO Schema & Model
const ipoSchema = new mongoose.Schema({
    companyName: String,
    priceBand: String,
    openDate: String,
    closeDate: String,
    issueSize: String,
    status: String // e.g., "Open", "Closed", "Upcoming"
});

const IPO = mongoose.model('IPO', ipoSchema);

// API Routes

// 1. Get all IPOs
app.get('/api/ipos', async (req, res) => {
    try {
        const ipos = await IPO.find();
        res.json(ipos);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 2. Add a new IPO
app.post('/api/ipos', async (req, res) => {
    const ipo = new IPO({
        companyName: req.body.companyName,
        priceBand: req.body.priceBand,
        openDate: req.body.openDate,
        closeDate: req.body.closeDate,
        issueSize: req.body.issueSize,
        status: req.body.status
    });

    try {
        const newIPO = await ipo.save();
        res.status(201).json(newIPO);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
// 3. Delete an IPO
app.delete('/api/ipos/:id', async (req, res) => {
    try {
        await IPO.findByIdAndDelete(req.params.id);
        res.json({ message: "IPO deleted successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
// 4. Update an IPO
app.put('/api/ipos/:id', async (req, res) => {
    try {
        const updatedIPO = await IPO.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedIPO);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});
// --- NEW: Application (Order) Schema ---
const applicationSchema = new mongoose.Schema({
    companyName: String,
    quantity: Number,
    price: Number,
    totalAmount: Number,
    date: { type: Date, default: Date.now }
});

const Application = mongoose.model('Application', applicationSchema);

// --- NEW: Application Routes ---

// 1. Place an Order (Buy/Apply)
app.post('/api/applications', async (req, res) => {
    try {
        const newApp = new Application(req.body);
        await newApp.save();
        res.status(201).json(newApp);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

// 2. Get My Orders (Portfolio)
app.get('/api/applications', async (req, res) => {
    try {
        const apps = await Application.find();
        res.json(apps);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// 3. Cancel Order (Sell/Withdraw)
app.delete('/api/applications/:id', async (req, res) => {
    try {
        await Application.findByIdAndDelete(req.params.id);
        res.json({ message: "Application withdrawn" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));