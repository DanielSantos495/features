# my-npm-package

Paquete de ejemplo listo para publicar en npm.

## Uso

```js
const { greet } = require('my-npm-package');
console.log(greet('mundo'));
```

## Publicar

1. Actualiza el campo `name` en `package.json` con el nombre deseado (p. ej. `@tu-scope/paquete` o `mi-paquete`).
2. Asegúrate de haber iniciado sesión en npm: `npm login`.
3. Publica:

```bash
npm publish --access public
```

Si usas un scope privado, ajusta `--access` según corresponda.
