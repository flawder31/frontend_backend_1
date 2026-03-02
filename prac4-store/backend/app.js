const express = require('express');
const { nanoid } = require('nanoid');
const cors = require('cors');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
const port = 5006;

app.use(express.json());
app.use(cors());

// ───────────────────────────────────────────────
// Список товаров (минимум 10, как в ПЗ №4)
// ───────────────────────────────────────────────
let products = [
  { id: nanoid(6), name: 'Смартфон Galaxy S25 Ultra', category: 'Смартфоны', description: 'Флагман 2025 с 200 МП камерой и 120 Гц экраном', price: 119990, stock: 32, rating: 4.9, image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400' },
  { id: nanoid(6), name: 'Ноутбук MacBook Pro 16" M4 Max', category: 'Ноутбуки', description: 'Максимальная производительность для видео и 3D', price: 349990, stock: 8, rating: 5.0, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400' },
  { id: nanoid(6), name: 'AirPods Pro 3', category: 'Аудио', description: 'Активное шумоподавление 2.0, адаптивный звук', price: 28990, stock: 95, rating: 4.8, image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=400' },
  { id: nanoid(6), name: 'Монитор LG UltraGear 27" 4K 144Hz', category: 'Мониторы', description: 'IPS, HDR10, G-Sync Compatible', price: 42990, stock: 19, rating: 4.7, image: 'https://images.unsplash.com/photo-1588108246893-c8f8907b42d0?w=400' },
  { id: nanoid(6), name: 'Механическая клавиатура Keychron K8 Pro', category: 'Периферия', description: 'Hot-swap, RGB, беспроводная', price: 12990, stock: 120, rating: 4.6, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400' },
  { id: nanoid(6), name: 'Мышь Logitech G Pro X Superlight 2', category: 'Периферия', description: '63 г, 8000 Гц polling rate', price: 15990, stock: 55, rating: 4.9, image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39d7?w=400' },
  { id: nanoid(6), name: 'iPad Pro 13" M4 2025', category: 'Планшеты', description: 'Tandem OLED, 120 Гц, Apple Pencil Pro', price: 189990, stock: 6, rating: 5.0, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400' },
  { id: nanoid(6), name: 'Apple Watch Ultra 3 Titanium', category: 'Гаджеты', description: '49 мм, двойная частота GPS, Action button', price: 94990, stock: 14, rating: 4.8, image: 'https://images.unsplash.com/photo-1523275335684-04cd461bbfca?w=400' },
  { id: nanoid(6), name: 'Samsung T9 Portable SSD 4TB', category: 'Хранение', description: '2000 МБ/с, USB 3.2 Gen 2x2', price: 34990, stock: 28, rating: 4.7, image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400' },
  { id: nanoid(6), name: 'Портативная колонка JBL Boombox 4', category: 'Аудио', description: 'IP67, 30 часов работы, PartyBoost', price: 39990, stock: 41, rating: 4.8, image: 'https://images.unsplash.com/photo-1585298723682-7115561c51c7?w=400' }
];

/**
 * @openapi
 * components:
 *   schemas:
 *     Product:
 *       type: object
 *       properties:
 *         id: { type: string, example: "abc123", description: "Уникальный ID (nanoid)" }
 *         name: { type: string, example: "Смартфон Galaxy S25 Ultra" }
 *         category: { type: string, example: "Смартфоны" }
 *         description: { type: string, example: "Флагман 2025 с 200 МП камерой" }
 *         price: { type: number, example: 119990 }
 *         stock: { type: number, example: 32 }
 *         rating: { type: number, example: 4.9 }
 *         image: { type: string, example: "https://images.unsplash.com/..." }
 *       required: [name, category, price, stock]
 *
 *     ErrorResponse:
 *       type: object
 *       properties:
 *         error: { type: string }
 *       required: [error]
 */

// ───────────────────────────────────────────────
// Главная страница (чтобы не было "Cannot GET /")
// ───────────────────────────────────────────────
app.get('/', (req, res) => {
  res.send(`
    <h1 style="text-align:center; margin-top:80px; font-family:sans-serif; color:#2c3e50;">
      Интернет-магазин гаджетов — ПЗ №4 + №5
    </h1>
    <p style="text-align:center; font-size:1.3rem;">
      <a href="/api/products" style="margin:0 20px;">Список товаров (JSON)</a><br>
      <a href="/api-docs" style="margin:0 20px; color:#27ae60;">Swagger документация</a>
    </p>
  `);
});

// ───────────────────────────────────────────────
// CRUD + Swagger-аннотации
// ───────────────────────────────────────────────

/**
 * @openapi
 * /api/products:
 *   get:
 *     summary: Получить все товары
 *     responses:
 *       200:
 *         description: Список товаров
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Product'
 */
app.get('/api/products', (req, res) => {
  res.json(products);
});

/**
 * @openapi
 * /api/products/{id}:
 *   get:
 *     summary: Получить товар по ID
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Товар найден
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Product'
 *       404:
 *         description: Товар не найден
 */
app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Товар не найден' });
  res.json(product);
});

/**
 * @openapi
 * /api/products:
 *   post:
 *     summary: Добавить новый товар
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, category, price, stock]
 *             properties:
 *               name: { type: string }
 *               category: { type: string }
 *               description: { type: string }
 *               price: { type: number }
 *               stock: { type: number }
 *               rating: { type: number }
 *               image: { type: string }
 *     responses:
 *       201:
 *         description: Товар создан
 *       400:
 *         description: Некорректные данные
 */
app.post('/api/products', (req, res) => {
  const { name, category, description, price, stock, rating = 0, image = '' } = req.body;

  if (!name || !category || typeof price !== 'number' || typeof stock !== 'number') {
    return res.status(400).json({ error: 'Обязательные поля: name, category, price, stock' });
  }

  const newProduct = {
    id: nanoid(6),
    name: name.trim(),
    category,
    description: description || '',
    price: Number(price),
    stock: Number(stock),
    rating: Number(rating),
    image
  };

  products.push(newProduct);
  res.status(201).json(newProduct);
});

/**
 * @openapi
 * /api/products/{id}:
 *   patch:
 *     summary: Обновить товар (частично)
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               category: { type: string }
 *               description: { type: string }
 *               price: { type: number }
 *               stock: { type: number }
 *               rating: { type: number }
 *               image: { type: string }
 *     responses:
 *       200:
 *         description: Товар обновлён
 *       404:
 *         description: Товар не найден
 */
app.patch('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Товар не найден' });

  const { name, category, description, price, stock, rating, image } = req.body;

  if (name !== undefined) product.name = name.trim();
  if (category !== undefined) product.category = category;
  if (description !== undefined) product.description = description;
  if (price !== undefined) product.price = Number(price);
  if (stock !== undefined) product.stock = Number(stock);
  if (rating !== undefined) product.rating = Number(rating);
  if (image !== undefined) product.image = image;

  res.json(product);
});

/**
 * @openapi
 * /api/products/{id}:
 *   delete:
 *     summary: Удалить товар
 *     parameters:
 *       - name: id
 *         in: path
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Товар удалён
 *       404:
 *         description: Товар не найден
 */
app.delete('/api/products/:id', (req, res) => {
  const index = products.findIndex(p => p.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Товар не найден' });
  products.splice(index, 1);
  res.status(204).send();
});

// ───────────────────────────────────────────────
// Swagger
// ───────────────────────────────────────────────
const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'API Интернет-магазина гаджетов',
      version: '1.0.0',
      description: 'CRUD API для товаров (ПЗ №4 + №5)',
    },
    servers: [{ url: `http://localhost:${port}` }],
  },
  apis: ['./app.js'],
};

const specs = swaggerJsdoc(options);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

app.listen(port, () => {
  console.log(`Сервер запущен → http://localhost:${port}`);
  console.log(`Swagger → http://localhost:${port}/api-docs`);
  console.log(`Список товаров → http://localhost:${port}/api/products`);
});