const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');
const cors = require('cors'); // Using the cors package for simplicity
const products = require('./products');
const stockPrice = require('./stock-price');

const port = 3000;

// Apply CORS middleware to all requests
const corsMiddleware = cors();

const server = http.createServer((req, res) => {
  corsMiddleware(req, res, () => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    const method = req.method;

    if (method === 'GET') {
      // --- START: NEW CODE FOR SERVING STATIC FILES ---
      if (pathname.startsWith('/products/')) {
        const filePath = path.join(__dirname, 'public', pathname);

        // Check if the file exists
        fs.readFile(filePath, (err, data) => {
          if (err) {
            res.writeHead(404, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ message: 'Image not found' }));
            return;
          }

          // Determine content type based on file extension
          const extname = path.extname(filePath).toLowerCase();
          const contentType = {
            '.jpeg': 'image/jpeg',
            '.jpg': 'image/jpeg',
            '.png': 'image/png',
          }[extname] || 'application/octet-stream';

          res.writeHead(200, { 'Content-Type': contentType });
          res.end(data);
        });
        return;
      }
      // --- END: NEW CODE ---

      // Endpoint: /api/products
      if (pathname === '/api/products') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(products));
        return;
      }

      // Endpoint: /api/stock-price/[sku]
      const stockPricePathMatch = pathname.match(/^\/api\/stock-price\/(\d+)$/);
      if (stockPricePathMatch) {
        const sku = stockPricePathMatch[1];
        const stockInfo = stockPrice[sku];

        if (stockInfo) {
          const priceInDollars = (stockInfo.price / 100).toFixed(2);
          const response = {
            sku: sku,
            stock: stockInfo.stock,
            price: priceInDollars,
          };
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(response));
          return;
        } else {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ message: 'SKU not found' }));
          return;
        }
      }
    }

    // Default response for not-found or unsupported methods
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ message: 'Endpoint not found or method not allowed' }));
  });
});

server.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});