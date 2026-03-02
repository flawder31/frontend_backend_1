const express = require('express');
const { nanoid } = require('nanoid');

const app = express();
const port = 5000;

app.use(express.json());

let products = [
  { id: nanoid(6), name: 'Смартфон Iphone 17', cost: 69990 },
  { id: nanoid(6), name: 'Ноутбук MacBook Air M3', cost: 129990 },
  { id: nanoid(6), name: 'Беспроводные наушники AirPods Pro 2', cost: 24990 }
];

function findProductOr404(id, res) {
  const product = products.find(p => p.id === id);
  if (!product) {
    res.status(404).json({ error: 'Товар не найден' });
    return null;
  }
  return product;
}

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (product) res.json(product);
});

app.post('/api/products', (req, res) => {
  const { name, cost } = req.body;

  if (!name || typeof cost !== 'number' || cost < 0) {
    return res.status(400).json({ error: 'Обязательные поля: name (строка), cost (положительное число)' });
  }

  const newProduct = {
    id: nanoid(6),
    name: name.trim(),
    cost: Number(cost)
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

app.put('/api/products/:id', (req, res) => {
  const product = findProductOr404(req.params.id, res);
  if (!product) return;

  const { name, cost } = req.body;

  if (name !== undefined) product.name = name.trim();
  if (cost !== undefined) {
    if (typeof cost !== 'number' || cost < 0) {
      return res.status(400).json({ error: 'cost должен быть положительным числом' });
    }
    product.cost = Number(cost);
  }

  res.json(product);
});

app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) {
    return res.status(404).json({ error: 'Товар не найден' });
  }

  products.splice(index, 1);
  res.status(204).send();
});

app.get('/', (req, res) => {
  res.send(`
    <h1>Практика №2</h1>
    <p>Сервер работает</p>
    <ul>
      <li>Все товары: <a href="/api/products">http://localhost:3000/api/products</a></li>
      <li>Swagger: <a href="/api-docs">http://localhost:3000/api-docs</a></li>
    </ul>
  `);
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
  console.log('API доступно по: http://localhost:5000/api/products');
});