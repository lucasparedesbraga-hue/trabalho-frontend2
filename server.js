// server.js
const express = require('express');
const fs = require('fs');
const cors = require('cors');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.post('/salvar', (req, res) => {
  fs.writeFile('data.json', JSON.stringify(req.body, null, 2), (err) => {
    if (err) {
      console.error('Erro ao salvar:', err);
      return res.status(500).send('Erro ao salvar os dados.');
    }
    console.log('Dados salvos com sucesso!');
    res.send('Dados salvos com sucesso!');
  });
});

app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
