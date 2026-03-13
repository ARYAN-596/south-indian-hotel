const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(express.json());
app.use(cors()); // Crucial for hosting frontend and backend on different sites

let activeOrders = [];

// 1. Receive order from Customer
app.post('/api/place-order', (req, res) => {
    const { tableId, items, total, paid } = req.body;
    
    const newOrder = {
        orderId: Date.now(),
        tableId,
        items,
        total,
        paid: paid || false,
        status: "Received",
        time: new Date().toLocaleTimeString()
    };

    activeOrders.push(newOrder);
    console.log(New Order: Table ${tableId});
    res.status(201).json({ success: true, orderId: newOrder.orderId });
});

// 2. Send orders to Kitchen
app.get('/api/kitchen/orders', (req, res) => {
    res.json(activeOrders);
});

// 3. Mark order as served (removes it from dashboard)
app.post('/api/kitchen/complete', (req, res) => {
    const { orderId } = req.body;
    activeOrders = activeOrders.filter(o => o.orderId !== orderId);
    res.json({ success: true });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(Server running on port ${PORT}));