import test from 'ava';

import { SaturatedColorExtractor } from '../src/color-extractor.js';

/**
 * Build a stand in for the decoded PNG the extractors are handed.
 *
 * @param  {[number, number, number][]} colors  The RGB colors to fill the image with.
 * @param  {number}                   alpha   The alpha to give every pixel.
 *
 * @return {{data: Buffer, width: number, height: number}}  The fake texture.
 */
function fakeTexture(colors, alpha = 255) {
	const data = Buffer.alloc(colors.length * 4);

	colors.forEach(([r, g, b], i) => {
		data[i * 4] = r;
		data[i * 4 + 1] = g;
		data[i * 4 + 2] = b;
		data[i * 4 + 3] = alpha;
	});

	return {data, width: colors.length, height: 1};
}

/**
 * Pull a color back out as an array so it can be compared without noise from
 * the RGBColor instance.
 *
 * @param  {import('shared/src/color.js').RGBColor} color  The color to read.
 *
 * @return {[number, number, number]}  The channels.
 */
function channels(color) {
	return [color.r, color.g, color.b];
}

/**
 * Repeat a color so it can act as the dominant tone in an image.
 *
 * @param  {[number, number, number]} color  The color to repeat.
 * @param  {number}                count   How many copies to make.
 *
 * @return {[number, number, number][]}  The repeated pixels.
 */
function repeat(color, count) {
	return Array.from({length: count}, () => color);
}

test('a saturated color beats a dominant desaturated one', async t => {
	// Arrange
	// This is the stone texture: a gray block with a few lighter and darker
	// shades. None of them are saturated, so the dominant gray should win
	// rather than whichever shade sits closest to the gray axis.
	const file = fakeTexture([
		...repeat([127, 127, 127], 118),
		...repeat([104, 104, 104], 17),
		...repeat([143, 143, 143], 50)
	]);

	// Act
	const palette = await new SaturatedColorExtractor().extract('stone.png', file);

	// Assert
	t.deepEqual(channels(palette.mostSaturated), [127, 127, 127]);
});

test('a single outlier pixel does not win', async t => {
	// Arrange
	// This is the poppy texture: a field of vivid red plus one dark brown
	// pixel. The dark pixel is the most saturated pixel by HSL standards but
	// it only covers a single pixel of the image.
	const file = fakeTexture([
		...repeat([237, 48, 44], 200),
		[116, 35, 3]
	]);

	// Act
	const palette = await new SaturatedColorExtractor().extract('poppy.png', file);

	// Assert
	t.deepEqual(channels(palette.mostSaturated), [237, 48, 44]);
});

test('a dark color does not win just for being dark', async t => {
	// Arrange
	// Both pixels are the same hue, but the near black one is what the old
	// distance from mid lightness term used to reward.
	const file = fakeTexture([
		...repeat([230, 120, 30], 100),
		[20, 8, 2]
	]);

	// Act
	const palette = await new SaturatedColorExtractor().extract('orange.png', file);

	// Assert
	t.deepEqual(channels(palette.mostSaturated), [230, 120, 30]);
});

test('near white does not win just for being near white', async t => {
	// Arrange
	const file = fakeTexture([
		...repeat([255, 255, 255], 200),
		...repeat([250, 245, 235], 20)
	]);

	// Act
	const palette = await new SaturatedColorExtractor().extract('snow.png', file);

	// Assert
	t.deepEqual(channels(palette.mostSaturated), [250, 245, 235]);
});

test('transparent pixels are ignored', async t => {
	// Arrange
	// The most saturated pixel in the image is invisible.
	const opaque = fakeTexture(repeat([200, 30, 30], 100));
	const transparent = fakeTexture(repeat([0, 255, 0], 50), 0);
	const file = {
		data: Buffer.concat([opaque.data, transparent.data]),
		width: opaque.width + transparent.width,
		height: 1
	};

	// Act
	const palette = await new SaturatedColorExtractor().extract('mixed.png', file);

	// Assert
	t.deepEqual(channels(palette.mostSaturated), [200, 30, 30]);
});

test('a fully transparent image has no most saturated color', async t => {
	// Arrange
	const file = fakeTexture(repeat([200, 30, 30], 10), 0);

	// Act
	const palette = await new SaturatedColorExtractor().extract('empty.png', file);

	// Assert
	t.is(palette.mostSaturated, null);
});

test('the extracted color is averaged into whole channels', async t => {
	// Arrange
	// These two shades are close enough to share a group, so the result is a
	// blend of the two rather than either pixel exactly.
	const file = fakeTexture([
		...repeat([200, 24, 24], 100),
		...repeat([204, 28, 28], 100)
	]);

	// Act
	const palette = await new SaturatedColorExtractor().extract('blend.png', file);

	// Assert
	t.deepEqual(channels(palette.mostSaturated), [202, 26, 26]);
});