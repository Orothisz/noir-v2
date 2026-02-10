import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd());

const routes = [
  '/', '/assistance', '/legal', '/register', '/admin', '/adminv1', '/login', '/signup', '/verified', '/403', '/best-mun-delhi-faridabad', '/committees',
];
const apis = [
  'ask.js', 'register.js', 'inquiry.js', 'admin-stats.js', 'adm.js', 'adm-kpi.js', 'daprivate.js', 'delcount.js', 'turnstile-verify.js',
];

const routerFile = fs.readFileSync(path.join(root, 'src/app/router.jsx'), 'utf8');
const routeMissing = routes.filter((r) => !routerFile.includes(`'${r}'`) && !routerFile.includes(`\"${r}\"`));
const apiMissing = apis.filter((f) => !fs.existsSync(path.join(root, 'api', f)));

console.log('Route parity:', routeMissing.length ? `MISSING ${routeMissing.join(', ')}` : 'OK');
console.log('API parity:', apiMissing.length ? `MISSING ${apiMissing.join(', ')}` : 'OK');

if (routeMissing.length || apiMissing.length) process.exit(1);
