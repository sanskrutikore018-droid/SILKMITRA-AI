import { translations } from './src/lib/translations.js';

console.log('=== LANGUAGES ===', Object.keys(translations));
for (const lang of Object.keys(translations)) {
  console.log(`\n=== LANG: ${lang} ===`);
  for (const [k, v] of Object.entries(translations[lang])) {
    if (typeof v === 'object' && v !== null) {
      console.log(`  ${k} (${Object.keys(v).length} keys)`);
    } else {
      console.log(`  ${k}: "${v}"`);
    }
  }
}
