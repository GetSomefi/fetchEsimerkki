console.log("Prokkis käynnistyy...");
const express = require('express');
const path = require('path');
const app = express();

// Middleware, jonka avulla Express ymmärtää JSON-muotoista dataa POST-pyynnöissä
app.use(express.json());

// Reitti index.html-tiedostolle
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// POST-reitti, johon front-end lähettää pyynnön
app.post('/api/viesti', (req, res) => {
    console.log('Vastaanotettiin dataa:', req.body);
    
    // Lähetetään vastaus
    res.status(200).json({ viesti: 'MOI!' });
});


const PORT = process.env.PORT || 3000;
// 0.0.0.0 sallii ulkoiset yhteydet
const HOST = '0.0.0.0';
// Käynnistys HOST-määrityksellä
app.listen(PORT, HOST, () => {
    console.log(`Palvelin on julkisesti saatavilla portissa ${PORT}`);
});