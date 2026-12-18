import { existsSync, readdirSync, rmSync } from 'node:fs';
import { basename, join, resolve } from 'node:path';

const migrationsDir = join(import.meta.dirname, 'migrations');
const target = process.argv[2];

if (!target) {
  console.error(
    'Uso: npm run migration:delete -- <archivo-o-nombre>\n' +
      'Ejemplo: npm run migration:delete -- 1797393265091-create_users_table.ts',
  );
  process.exit(1);
}

if (!existsSync(migrationsDir)) {
  console.error(`No existe el directorio de migraciones: ${migrationsDir}`);
  process.exit(1);
}

const requested = basename(target);
const files = readdirSync(migrationsDir).filter((file) => !file.endsWith('.map'));

const exactPath = join(migrationsDir, requested);
const matches = existsSync(exactPath)
  ? [requested]
  : files.filter((file) => file.includes(requested));

if (matches.length === 0) {
  console.error(`No se encontro ninguna migracion que coincida con "${requested}".`);
  process.exit(1);
}

if (matches.length > 1) {
  console.error(
    `Hay varias migraciones que coinciden con "${requested}":\n` +
      matches.map((file) => `  - ${file}`).join('\n') +
      '\nIndica el nombre completo.',
  );
  process.exit(1);
}

const fileToDelete = resolve(migrationsDir, matches[0]);
const compiledFile = join(
  resolve(import.meta.dirname, '../../dist/database/migrations'),
  matches[0].replace(/\.ts$/, '.js'),
);

rmSync(fileToDelete);
if (existsSync(compiledFile)) {
  rmSync(compiledFile);
}

console.log(`Migracion eliminada: ${fileToDelete}`);
