import fs from 'fs';
import path from 'path';

// 1. Create package.json
const packageJson = {
  "name": "paris-travel-website",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "lint": "eslint .",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "lucide-react": "^0.470.0"
  },
  "devDependencies": {
    "@types/react": "^18.3.18",
    "@types/react-dom": "^18.3.5",
    "@vitejs/plugin-react": "^4.3.4",
    "typescript": "~5.7.2",
    "vite": "^6.0.5",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/vite": "^4.0.0"
  }
};
fs.writeFileSync('package.json', JSON.stringify(packageJson, null, 2));

// 2. Create vite.config.ts
const viteConfig = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
`;
fs.writeFileSync('vite.config.ts', viteConfig);

// 3. Create tsconfig.json
const tsconfig = `{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true
  },
  "include": ["src"]
}
`;
fs.writeFileSync('tsconfig.json', tsconfig);

// 4. Edit index.html
const indexHtml = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Paris Travel Website</title>
    <!-- We link style.css for our scrollbar and custom styles -->
    <link rel="stylesheet" href="/style.css" />
  </head>
  <body>
    <!-- Canvas for smooth scroll animation -->
    <canvas id="animation-canvas" style="position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; pointer-events: none; z-index: -10;"></canvas>
    
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
    <script src="/script.js"></script>
  </body>
</html>
`;
fs.writeFileSync('index.html', indexHtml);

// 5. Replace bg-black with bg-transparent in App.tsx and Section components
function replaceInFile(filePath) {
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(/bg-black/g, 'bg-transparent');
    fs.writeFileSync(filePath, content);
    console.log('Replaced bg-black in', filePath);
  }
}

replaceInFile('src/App.tsx');
replaceInFile('src/components/TrustedBrandsSection.tsx');
replaceInFile('src/components/TestimonialMetricSection.tsx');
replaceInFile('src/components/SplitFeaturesSection.tsx');
replaceInFile('src/components/KineticStudioSection.tsx');

// 6. Update index.css to have transparent body
const indexCssPath = 'src/index.css';
if (fs.existsSync(indexCssPath)) {
  let content = fs.readFileSync(indexCssPath, 'utf8');
  content = content.replace('background-color: #000000;', 'background-color: transparent;');
  fs.writeFileSync(indexCssPath, content);
  console.log('Updated index.css');
}

// 7. Update style.css to also not force black body
const styleCssPath = 'style.css';
if (fs.existsSync(styleCssPath)) {
  let content = fs.readFileSync(styleCssPath, 'utf8');
  content = content.replace('background-color: #000000;', 'background-color: transparent;');
  // Also remove the #scroll-container and #animation-canvas rules as we moved canvas inline 
  // and scroll height is now determined by React app content
  content = content.replace(/#scroll-container {[\s\S]*?}/, '');
  content = content.replace(/#animation-canvas {[\s\S]*?}/, '');
  fs.writeFileSync(styleCssPath, content);
  console.log('Updated style.css');
}

console.log('Setup complete!');
