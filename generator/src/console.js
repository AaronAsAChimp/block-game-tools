import chalk from 'chalk';

export function printImageRGBA(pixels, width, height) {
	console.log();
	let lines = '';
	const scanLines = Math.floor(height / 2) * 2;

	for (let y = 0; y < scanLines; y += 2) {
		for (let x = 0; x < width; x++) {
			const posTop = ((y * width) + x) * 4;
			const posBottom = posTop + (width * 4);
			const transparentTop = pixels[posTop + 3] < 128;
			const transparentBottom = pixels[posBottom + 3] < 128;

			if (transparentTop && transparentBottom) {
				lines += ' ';
			} else if (transparentBottom) {
				lines += chalk
					.rgb(
						pixels[posTop],
						pixels[posTop + 1],
						pixels[posTop + 2]
					)('\u2580');
			} else if (transparentTop) {
				lines += chalk
					.rgb(
						pixels[posBottom],
						pixels[posBottom + 1],
						pixels[posBottom + 2]
					)('\u2584');
			} else {
				lines += chalk
					.rgb(
						pixels[posTop],
						pixels[posTop + 1],
						pixels[posTop + 2]
					)
					.bgRgb(
						pixels[posBottom],
						pixels[posBottom + 1],
						pixels[posBottom + 2]
					)('\u2580');
			}
		}

		lines += '\n';
	}

	if (!((height % 2) === 0)) {
		for (let x = 0; x < width; x++) {
			const posTop = (((height - 1) * width) + x) * 4;
			const transparentTop = pixels[posTop + 3] < 128;

			if (transparentTop) {
				lines += chalk
						.rgb(
							pixels[posTop],
							pixels[posTop + 1],
							pixels[posTop + 2]
						)('\u2580');
			} else {
				lines += ' '
			}
		}
	}

	console.log(lines);
}

export function printImageBW(pixels, width, height, mult=1) {
	console.log();
	let lines = '';
	const scanLines = Math.floor(height / 2) * 2;

	for (let y = 0; y < scanLines; y += 2) {
		for (let x = 0; x < width; x++) {
			const posTop = ((y * width) + x);
			const posBottom = posTop + width;

			lines += chalk
				.rgb(
					pixels[posTop] * mult,
					pixels[posTop] * mult,
					pixels[posTop] * mult
				)
				.bgRgb(
					pixels[posBottom] * mult,
					pixels[posBottom] * mult,
					pixels[posBottom] * mult
				)('\u2580');
		}

		lines += '\n';
	}

	if (!((height % 2) === 0)) {
		for (let x = 0; x < width; x++) {
			const posTop = (((height - 1) * width) + x);

			lines += chalk
					.rgb(
						pixels[posTop] * mult,
						pixels[posTop] * mult,
						pixels[posTop] * mult
					)('\u2580');
		}
	}

	console.log(lines);
}