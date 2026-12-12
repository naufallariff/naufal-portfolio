import assert from 'node:assert/strict';
import {readdirSync,readFileSync} from 'node:fs';
for(const directory of ['public/images/projects','public/images/profile']) {
    const files=readdirSync(directory).filter(name=>/\.(png|jpe?g|webp)$/i.test(name));
    assert.ok(files.length);
    for(const file of files) {
        assert.ok(file.endsWith('.webp'),file);
        const bytes=readFileSync(`${directory}/${file}`);
        assert.equal(bytes.toString('ascii',0,4),'RIFF');
        assert.equal(bytes.toString('ascii',8,12),'WEBP');
    }
}
for(const file of ['components/sections/Hero.tsx','components/sections/ProjectSlider.tsx']) {
    assert.doesNotMatch(readFileSync(file,'utf8'),/\/images\/[^"\s]+\.(png|jpe?g)/i);
}
console.log('All served photos and screenshots use WebP');
