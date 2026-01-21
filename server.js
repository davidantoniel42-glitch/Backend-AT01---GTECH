const express = require("express");
const app = express();

// Permite trabalhar com JSON
app.use(express.json());

// Lista fixa de alunos (simulando um banco de dados)
const items = [
  { id: 1, nome: "Ana", media: 8.5 },
  { id: 2, nome: "Bruno", media: 7.2 },
  { id: 3, nome: "Carla", media: 9.1 },
  { id: 4, nome: "Daniel", media: 6.8 },
  { id: 5, nome: "Eduarda", media: 8.0 },
];

// GET /items - lista todos os alunos
app.get("/items", (req, res) => {
  res.json(items);
});

// GET /items/:id - busca um aluno pelo ID
app.get("/items/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find((i) => i.id === id);

  if (!item) {
    return res.status(404).json({ erro: "Item não encontrado" });
  }

  res.json(item);
});

// Inicializa o servidor
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta http://localhost:${PORT}`);
  console.log(`Acesse http://localhost:${PORT}/items para ver os endpoints`);
});
