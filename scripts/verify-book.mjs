import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = process.cwd();
const errors = [];

// Source omissions had plain-text citations, so the local-image checks alone
// could not detect them. Keep every restored figure and its license auditable.
const restored = JSON.parse(fs.readFileSync(path.join(root, 'images/restored/manifest.json'), 'utf8'));
const openLicenses = /^(CC BY(?:-SA)? [234]\.0|CC BY-SA 2\.5|CC0|Public domain)$/;
for (const figure of restored) {
  const page = fs.readFileSync(path.join(root, figure.page), 'utf8');
  const marker = `:label: ${figure.label}\n`;
  const position = page.indexOf(marker);
  if (position < 0) {
    errors.push(`Missing restored figure ${figure.label} in ${figure.page}`);
    continue;
  }
  if (page.indexOf(marker, position + marker.length) >= 0) errors.push(`Duplicate restored figure: ${figure.label}`);
  const start = page.lastIndexOf('```{figure}', position);
  const end = page.indexOf('\n```', position);
  const block = start < 0 || end < 0 ? '' : page.slice(start, end);
  const numbering = figure.number ? `:enumerator: ${figure.number}\n` : ':enumerated: false\n';
  if (!block.includes(numbering)) errors.push(`Incorrect numbering for ${figure.label} in ${figure.page}`);
  for (const asset of figure.assets) {
    const filename = path.join(root, 'images/restored', asset.file);
    if (!fs.existsSync(filename)) {
      errors.push(`Missing restored asset: ${asset.file}`);
      continue;
    }
    if (!openLicenses.test(asset.license) || !asset.credit || !asset.source || !asset.license_url || !asset.alt) {
      errors.push(`Incomplete open-license attribution or alt text: ${asset.file}`);
    }
    const digest = createHash('sha256').update(fs.readFileSync(filename)).digest('hex');
    if (digest !== asset.sha256) errors.push(`Restored asset differs from its provenance record: ${asset.file}`);
    if (asset.web_file) {
      const web = path.join(root, 'images/restored', asset.web_file);
      if (!fs.existsSync(web) || createHash('sha256').update(fs.readFileSync(web)).digest('hex') !== asset.web_sha256) {
        errors.push(`Missing or modified web photograph: ${asset.web_file}`);
      }
    }
    if (!block.includes(`../images/restored/${asset.web_file ?? asset.file}`)) errors.push(`Restored asset is not displayed: ${asset.file}`);
    if (!block.includes(asset.source) || !block.includes(asset.license_url) || !block.includes(asset.credit)) {
      errors.push(`Missing displayed attribution: ${asset.file}`);
    }
  }
}
if (errors.length) throw new Error(errors.join('\n'));

console.log(`${restored.length} restored figures match their provenance records.`);
