const fs = require('fs');

function saveProductsToFile(products) {
  const content = products.map(p =>
    `Nombre: ${p.name}
Precio: ${p.price}
Link: ${p.link}
-------------------------`
  ).join('\n');

  fs.writeFileSync('productos.txt', content);
}

module.exports = saveProductsToFile;
