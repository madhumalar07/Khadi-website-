import fs from 'fs';
import path from 'path';
import https from 'https';

const exportDir = 'c:/Users/madhu/Videos/moives/khadi/stitch-export';
const outDir = 'c:/Users/madhu/.gemini/antigravity/scratch/stitch_htmls';

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

const files = fs.readdirSync(exportDir).filter(f => f.endsWith('.tsx'));

async function fetchUrl(url, outputPath) {
  return new Promise((resolve, reject) => {
    https.get(url, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        fs.writeFileSync(outputPath, data);
        resolve();
      });
    }).on('error', err => reject(err));
  });
}

async function main() {
  for (const file of files) {
    const content = fs.readFileSync(path.join(exportDir, file), 'utf-8');
    const urlMatch = content.match(/https:\/\/[^\s<"']+/);
    if (urlMatch) {
      const url = urlMatch[0];
      const outPath = path.join(outDir, file.replace('.tsx', '.html'));
      console.log(`Fetching ${file} -> ${url}`);
      await fetchUrl(url, outPath);
      console.log(`Saved ${outPath}`);
    } else {
      console.log(`No URL found in ${file}`);
    }
  }
}

main().catch(console.error);
