import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const res = 'android/app/src/main/res';
const logo = await readFile('assets/logo.svg');
const appIcon = await readFile('static/icons/icon_512.png');

const densities = {
	mdpi: 1,
	hdpi: 1.5,
	xhdpi: 2,
	xxhdpi: 3,
	xxxhdpi: 4
};

const adaptiveSizes: Record<string, number> = {};
const splashFiles = [];

for (const [density, scale] of Object.entries(densities)) {
	// Adaptive icon foreground: 108dp canvas, glyph is already sized to fit the safe zone.
	adaptiveSizes[density] = Math.round(108 * scale);
	await sharp(logo)
		.resize(adaptiveSizes[density], adaptiveSizes[density])
		.png()
		.toFile(`${res}/mipmap-${density}/ic_launcher_foreground.png`);

	// Legacy icons (launchers on API < 26 and some OEM launchers).
	const legacySize = Math.round(48 * scale);
	const legacyIcon = await sharp(appIcon).resize(legacySize, legacySize).png().toBuffer();
	await writeFile(`${res}/mipmap-${density}/ic_launcher.png`, legacyIcon);
	await writeFile(`${res}/mipmap-${density}/ic_launcher_round.png`, legacyIcon);
}

for (const dir of [
	'drawable',
	'drawable-port-mdpi',
	'drawable-port-hdpi',
	'drawable-port-xhdpi',
	'drawable-port-xxhdpi',
	'drawable-port-xxxhdpi',
	'drawable-land-mdpi',
	'drawable-land-hdpi',
	'drawable-land-xhdpi',
	'drawable-land-xxhdpi',
	'drawable-land-xxxhdpi'
]) {
	const file = dir === 'drawable' ? `${res}/drawable/splash.png` : `${res}/${dir}/splash.png`;
	const { width, height } = await sharp(file).metadata();
	const iconSize = Math.round(Math.min(width, height) * 0.28);
	const icon = await sharp(appIcon).resize(iconSize, iconSize).png().toBuffer();

	await sharp({
		create: { width, height, channels: 4, background: '#000000' }
	})
		.composite([{ input: icon, gravity: 'centre' }])
		.png()
		.toFile(file);

	splashFiles.push(`${file} (${width}x${height}, icon ${iconSize}px)`);
}

await writeFile(
	`${res}/values/ic_launcher_background.xml`,
	`<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="ic_launcher_background">#066649</color>
</resources>
`
);

console.log('Generated adaptive icon sizes:', adaptiveSizes);
console.log(`Generated ${splashFiles.length} splash images`);
