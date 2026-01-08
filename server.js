const express = require('express');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const upload = multer({ dest: 'uploads/' });

const app = express();
app.use(express.json());
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});
app.use(express.static(__dirname));

const pfile = path.join(__dirname, 'products.json');

app.get('/api/products', (req, res) => {
  try {
    const d = fs.readFileSync(pfile, 'utf8');
    const products = d.trim() ? JSON.parse(d) : [];
    res.json(products);
  } catch (e) {
    res.json([]);
  }
});

app.post('/api/products', upload.single('image'), (req, res) => {
  try {
    console.log('POST received:', req.body);
    const d = fs.readFileSync(pfile, 'utf8');
    const list = d.trim() ? JSON.parse(d) : [];
    
    let imagePath = null;
    if (req.file) {
      const ext = path.extname(req.file.originalname);
      const newName = req.file.filename + ext;
      fs.renameSync(req.file.path, path.join('uploads', newName));
      imagePath = '/uploads/' + newName;
    }
    
    list.push({
      id: Date.now(),
      name: req.body.name,
      category: req.body.category,
      price: req.body.price,
      condition: req.body.condition,
      description: req.body.description,
      featured: req.body.featured,
      badge: req.body.badge,
      image: imagePath
    });
    
    fs.writeFileSync(pfile, JSON.stringify(list, null, 2), 'utf8');
    console.log('Products saved:', list);
    res.json({ success: true });
  } catch (e) {
    console.error('POST error:', e);
    res.json({ success: false, error: e.message });
  }
});

app.delete('/api/products/:id', (req, res) => {
  try {
    const d = fs.readFileSync(pfile, 'utf8');
    let list = d.trim() ? JSON.parse(d) : [];
    list = list.filter(p => p.id != req.params.id);
    fs.writeFileSync(pfile, JSON.stringify(list, null, 2), 'utf8');
    res.json({ success: true });
  } catch (e) {
    res.json({ success: false });
  }
});

app.listen(3000, () => console.log('Server running on 3000'));
