import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';

for (const locale of ['en', 'id']) {
    const messages = JSON.parse(readFileSync(`messages/${locale}.json`, 'utf8'));
    assert.match(messages.Footer.location, /Tangerang/);
    assert.match(messages.Experience.jobs[0].period, /2026/);
    assert.match(messages.Experience.jobs[0].description, /Tauri/);
    const qa = messages.Experience.jobs.find(job => job.role.includes('QA'));
    assert.match(qa.period, /Sep 2026/);
    assert.deepEqual(Object.keys(messages.Gallery.projects), ['uwais', 'uwaisWebsite']);
    assert.match(messages.Footer.studioText, /ShelfUI/);
    assert.doesNotMatch(messages.Footer.studioText, /Fyuraa Studio/i);
}

const footer = readFileSync('components/sections/Footer.tsx', 'utf8');
assert.ok(footer.includes('mailto:'));
assert.ok(footer.includes('https://shelfui.pages.dev'));
assert.ok(!footer.includes('fyuraa-studio'));
const hero = readFileSync('components/sections/Hero.tsx', 'utf8');
assert.ok(hero.includes('/docs/naufal-arif-web-cv.pdf'));
assert.ok(hero.includes('/docs/naufal-arif-data-qa-cv.pdf'));
assert.ok(existsSync('public/docs/naufal-arif-web-cv.pdf'));
assert.ok(existsSync('public/docs/naufal-arif-data-qa-cv.pdf'));
assert.ok(!existsSync('public/docs/cv-muhammad-naufal-arif.pdf'));
assert.ok(existsSync('app/[locale]/opengraph-image.tsx'));
const gallery = readFileSync('components/sections/ProjectSlider.tsx', 'utf8');
const assets = [...gallery.matchAll(/src: "(\/images\/projects\/[^\"]+)"/g)];
assert.equal(assets.length, 6);
for (const [, asset] of assets) assert.ok(existsSync(`public${asset}`), asset);
assert.match(readFileSync('app/[locale]/page.tsx', 'utf8'), /^\s*<ProjectSlider \/>/m);
console.log('Bilingual portfolio and public asset checks passed');
