import fs from 'fs';
import path from 'path';

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const p = path.join(dir, file);
    if (fs.statSync(p).isDirectory()) {
      walk(p);
    } else if (p.endsWith('.tsx')) {
      let content = fs.readFileSync(p, 'utf8');
      content = content.replace(/checked=""/g, 'defaultChecked');
      content = content.replace(/required=""/g, 'required');
      content = content.replace(/disabled=""/g, 'disabled');
      content = content.replace(/selected=""/g, 'defaultValue');
      // Fix style="background-image: url('...');" which might have snuck in if there was any inline style
      // but actually we already converted style string to object for known strings. Let's do a general fix for style="x: y" if any
      const styleMatches = content.match(/style="([^"]*)"/g);
      if (styleMatches) {
        for (const match of styleMatches) {
           const inner = match.substring(7, match.length - 1);
           const parts = inner.split(';').filter(Boolean);
           let objStr = '{';
           for (const part of parts) {
               let [k, v] = part.split(':');
               if(k && v) {
                  k = k.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
                  objStr += `${k}: "${v.trim().replace(/"/g, "'")}", `;
               }
           }
           objStr += '}';
           content = content.replace(match, `style={${objStr}}`);
        }
      }
      fs.writeFileSync(p, content);
    }
  }
}

walk('./app');
walk('./components');
console.log('Fixed boolean attrs and styles');
