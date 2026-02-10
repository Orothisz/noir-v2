import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(process.cwd());

const routes = ['/', '/assistance', '/legal', '/register', '/admin', '/adminv1', '/login', '/signup', '/verified', '/403', '/best-mun-delhi-faridabad', '/committees'];
const apiOriginalParity = ['ask.js', 'register.js', 'inquiry.js', 'admin-stats.js', 'adm.js', 'adm-kpi.js', 'daprivate.js', 'delcount.js', 'turnstile-verify.js'];
const apiV3Plus = ['site-content.js', 'admin-content.js'];

const routerFile = fs.readFileSync(path.join(root, 'src/app/router.jsx'), 'utf8');
const routeMissing = routes.filter((r) => !routerFile.includes(`'${r}'`) && !routerFile.includes(`"${r}"`));
const apiMissing = [...apiOriginalParity, ...apiV3Plus].filter((f) => !fs.existsSync(path.join(root, 'api', f)));

const assistance = fs.readFileSync(path.join(root, 'src/pages/Assistance.jsx'), 'utf8');
const home = fs.readFileSync(path.join(root, 'src/pages/Home.jsx'), 'utf8');
const admin = fs.readFileSync(path.join(root, 'src/pages/Admin.jsx'), 'utf8');

const checks = [
  { name: 'Assistance has Chat tab', ok: assistance.includes("tab === 'chat'") },
  { name: 'Assistance has Rubric tab', ok: assistance.includes("tab === 'rubric'") },
  { name: 'Assistance has Committees tab', ok: assistance.includes("tab === 'committee'") },
  { name: 'Home has Talk to us', ok: home.includes('Talk to us') },
  { name: 'Admin has CMS editor', ok: admin.includes('Website CMS') && admin.includes('Save Changes') },
];

console.log('Route parity:', routeMissing.length ? `MISSING ${routeMissing.join(', ')}` : 'OK');
console.log('API parity + v3 additions:', apiMissing.length ? `MISSING ${apiMissing.join(', ')}` : 'OK');
checks.forEach((c) => console.log(`${c.name}: ${c.ok ? 'OK' : 'MISSING'}`));

if (routeMissing.length || apiMissing.length || checks.some((c) => !c.ok)) process.exit(1);
