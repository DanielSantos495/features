const { greet } = require('./index');

const out = greet('prueba');
if (out !== '¡Hola, prueba!') {
  console.error('Test failed', out);
  process.exit(1);
}
console.log('OK');
