const fs = require('fs');
const path = require('path');

try {
  const root = process.cwd();
  const indexHtml = path.join(root, 'index.html');

  if (!fs.existsSync(indexHtml)) {
    fail('index.html not found in project root.');
  } else {
    ok('index.html exists');
  }

  const html = fs.readFileSync(indexHtml, 'utf8');
  const entryMatch = html.match(/src=["']\/src\/(.+?)["']/);

  if (!entryMatch) {
    fail('Could not detect entry script in index.html. Look for src="/src/..." ');
  } else {
    const entry = entryMatch[1];
    ok('Detected entry in index.html: ' + entry);

    const entryPath = path.join(root, 'src', entry);
    if (!fs.existsSync(entryPath)) {
      fail(`Detected entry ${entry} but file not found at src/${entry}. Did you name the file correctly (main.jsx vs index.tsx)?`);
    } else {
      ok(`Entry file src/${entry} exists`);
    }

    if (entry.endsWith('.tsx') || entry.endsWith('.ts')) {
      fail(
        `index.html references a TypeScript entry (${entry}). This project is configured for JavaScript (.jsx). Either change entry to main.jsx or convert project to TypeScript.`
      );
    }
  }

  const viteConfig = path.join(root, 'vite.config.js');
  if (!fs.existsSync(viteConfig)) {
    fail('vite.config.js not found.');
  } else {
    ok('vite.config.js exists');
  }

  const pkgJsonPath = path.join(root, 'package.json');
  const pkg = JSON.parse(fs.readFileSync(pkgJsonPath, 'utf8'));
  const devDeps = Object.keys(pkg.devDependencies || {});

  if (devDeps.some((d) => d.toLowerCase().includes('typescript'))) {
    console.warn('⚠ package.json contains TypeScript devDependencies. Double-check whether you intended a TypeScript project.');
  }

  if (process.exitCode === 1) {
    console.error('\nOne or more checks failed. Fix the issues above and run `npm test` again.');
    process.exit(1);
  } else {
    console.log('\nAll checks passed. You can start the dev server with `npm run dev`.');
    process.exit(0);
  }

} catch (err) {
  console.error('Error while running checks:', err.message);
  process.exit(1);
}
