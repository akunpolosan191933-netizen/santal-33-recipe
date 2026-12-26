import fs from 'node:fs';

const RECIPE_TEXT = `Kitchen Table Santal 33 DIY Perfume (100g Alcohol Spray)
Precision scale setup in a clean glass beaker: sandalwood oil 6.5g, iris butter (orris) 4.0g, leather accord 3.0g, cedarwood oil 2.0g, papyrus oil 1.0g, ambrox (10%) 0.8g, violet leaf absolute 0.4g, cardamom oil 0.3g (Total fragrance: 18.0g).
1. Blend: Stir fragrance oils for 2 minutes until iris butter fully incorporates.
2. Dilute: Add perfumer's alcohol (95% ethanol) 82.0g; swirl gently until homogenous (Total batch: exactly 100.0g).
3. Curing time: 3 weeks (21 days) maceration in a cool, dark cabinet, shaking gently once a week.
4. Filter & Bottle: Filter through paper into a fine-mist spray atomizer.
Patch-test warning: first try a little on a small patch of skin (inner wrist), wait 24 hours, and only use more widely if there is no irritation.`;

fs.mkdirSync('/output', { recursive: true });
const filePath = '/output/entry.txt';
const contentWithNewline = RECIPE_TEXT + '\n';
fs.writeFileSync(filePath, contentWithNewline, 'utf8');

console.log(RECIPE_TEXT);
console.log('Character count:', RECIPE_TEXT.length);
