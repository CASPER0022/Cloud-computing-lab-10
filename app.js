const express = require('express');
const app = express();
const PORT = 3000;

// your classroom coordinates (change if needed)
const location = {
    latitude: 9.9312,
    longitude: 76.2673
};

app.get('/location', (req, res) => {
    res.json(location);
});

app.get('/', (req, res) => {
    res.send("GPS Microservice Running 🚀");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

const client = require('prom-client');
const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics();

app.get('/metrics', async (req, res) => {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
});