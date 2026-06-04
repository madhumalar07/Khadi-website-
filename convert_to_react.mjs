import fs from 'fs';
import path from 'path';

const outDir = 'c:/Users/madhu/Videos/moives/khadi/app';
const compDir = 'c:/Users/madhu/Videos/moives/khadi/components';
const htmlDir = 'c:/Users/madhu/.gemini/antigravity/scratch/stitch_htmls';

if (!fs.existsSync(compDir)) fs.mkdirSync(compDir, { recursive: true });

const routeMap = {
  'Screenb01aab80.html': 'page.tsx', // Home
  'Screen0ded23ec.html': 'collections/page.tsx', // Collections
  'Screen291ffad7.html': 'collections/home-living/page.tsx', // Home & Living
  'Screen309c46ed.html': 'product/[id]/page.tsx', // Product Detail
  'Screen0424b607.html': 'cart/page.tsx', // Shopping Cart
  'Screenb0d13d89.html': 'checkout/page.tsx', // Checkout
  'Screen7444127a.html': 'order-confirmation/page.tsx', // Order Confirmation
  'Screena88cb4ee.html': 'login/page.tsx', // Login
  'Screen49f84e51.html': 'account/transactions/page.tsx' // Transaction History
};

function htmlToJsx(html) {
  let jsx = html;
  // Replace class with className
  jsx = jsx.replace(/class="/g, 'className="');
  // Replace for with htmlFor
  jsx = jsx.replace(/for="/g, 'htmlFor="');
  // Close unclosed tags
  jsx = jsx.replace(/<img([^>]*[^\/])>/g, '<img$1 />');
  jsx = jsx.replace(/<input([^>]*[^\/])>/g, '<input$1 />');
  jsx = jsx.replace(/<hr([^>]*[^\/])>/g, '<hr$1 />');
  jsx = jsx.replace(/<br([^>]*[^\/])>/g, '<br$1 />');
  // Replace styles
  jsx = jsx.replace(/style="font-variation-settings: 'FILL' 1;"/g, 'style={{ fontVariationSettings: "\\\'FILL\\\' 1" }}');
  jsx = jsx.replace(/style="font-variation-settings: 'wght' 200;"/g, 'style={{ fontVariationSettings: "\\\'wght\\\' 200" }}');
  // Fix svg viewBox
  jsx = jsx.replace(/viewbox=/g, 'viewBox=');
  // Replace HTML comments
  jsx = jsx.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');
  // Replace inline SVGs and attributes if needed
  jsx = jsx.replace(/xmlns:xlink=/g, 'xmlnsXlink=');
  jsx = jsx.replace(/stroke-width=/g, 'strokeWidth=');
  jsx = jsx.replace(/stroke-linecap=/g, 'strokeLinecap=');
  jsx = jsx.replace(/stroke-linejoin=/g, 'strokeLinejoin=');
  jsx = jsx.replace(/fill-rule=/g, 'fillRule=');
  jsx = jsx.replace(/clip-rule=/g, 'clipRule=');
  
  return jsx;
}

let headerSaved = false;
let footerSaved = false;

for (const [file, route] of Object.entries(routeMap)) {
  const filePath = path.join(htmlDir, file);
  if (!fs.existsSync(filePath)) {
    console.log(`Missing ${file}`);
    continue;
  }
  
  const content = fs.readFileSync(filePath, 'utf-8');
  
  // Extract Header
  if (!headerSaved) {
    const headerMatch = content.match(/<header[^>]*>[\s\S]*?<\/header>/);
    if (headerMatch) {
      const headerJsx = htmlToJsx(headerMatch[0]);
      fs.writeFileSync(path.join(compDir, 'Header.tsx'), `export default function Header() {\n  return (\n    ${headerJsx}\n  );\n}`);
      headerSaved = true;
    }
  }

  // Extract Footer
  if (!footerSaved) {
    const footerMatch = content.match(/<footer[^>]*>[\s\S]*?<\/footer>/);
    if (footerMatch) {
      const footerJsx = htmlToJsx(footerMatch[0]);
      fs.writeFileSync(path.join(compDir, 'Footer.tsx'), `export default function Footer() {\n  return (\n    ${footerJsx}\n  );\n}`);
      footerSaved = true;
    }
  }

  // Extract Main
  const mainMatch = content.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  let mainContent = '<div className="min-h-screen flex items-center justify-center">Main content missing</div>';
  if (mainMatch) {
    mainContent = mainMatch[0]; // including <main> tag
  } else {
     // sometimes they use a wrapping div instead of <main>
     const bodyContentMatch = content.match(/<body[^>]*>[\s\S]*?<header[^>]*>[\s\S]*?<\/header>([\s\S]*?)<footer[^>]*>[\s\S]*?<\/footer>[\s\S]*?<\/body>/);
     if (bodyContentMatch && bodyContentMatch[1]) {
       mainContent = `<main className="flex-grow">${bodyContentMatch[1].trim()}</main>`;
     }
  }
  
  const pageJsx = htmlToJsx(mainContent);
  const routePath = path.join(outDir, route);
  const routeDir = path.dirname(routePath);
  if (!fs.existsSync(routeDir)) fs.mkdirSync(routeDir, { recursive: true });
  
  fs.writeFileSync(routePath, `export default function Page() {\n  return (\n    ${pageJsx}\n  );\n}`);
  console.log(`Created ${route}`);
}
console.log('Conversion complete');
