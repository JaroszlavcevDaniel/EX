const express = require('express'); 

const app = express();

const HOST = '127.0.0.1';
const PORT = 5000;



app.get('/api/status', (req, res) => {
    res.status(200).json({ 
        status: 'ok',
        message: 'Üdvözöljük az API-n!'
    });
}) 

app.get('/api/time', (res) => {
  const currentTime = new Date().toISOString(); 
  res.json({ time: currentTime });
}) 

app.listen(PORT, HOST, () => {
    console.log(`A szerver fut a http://${HOST}:${PORT} címen`);
});
