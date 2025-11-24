const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Ler farmácias do arquivo
function getPharmacies() {
  const data = fs.readFileSync(__dirname + "/data.json", "utf-8");
  return JSON.parse(data);
}

// Listar farmácias
app.get("/api/pharmacies", (req, res) => {
  res.json(getPharmacies());
});

// Adicionar farmácia solidária
app.post("/api/pharmacies", (req, res) => {
  const pharmacies = getPharmacies();
  const newPharmacy = req.body;
  pharmacies.push(newPharmacy);

  fs.writeFileSync(__dirname + "/data.json", JSON.stringify(pharmacies, null, 2));
  res.status(201).json({ message: "Farmácia adicionada com sucesso!" });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
