import { RGBColor } from 'shared';

export class MissingColors {
	/**
	 * @type {import('shared/src/block').LabColor[]}
	 */
	#colors;

	constructor() {
		this.#colors = [];
	}

	/**
	 * @param {import('shared/src/block').LabColor} color
	 */
	addColor(color) {
		this.#colors.push(color);
	}

	/**
	 * Generate a random color
	 *
	 * @return {import('shared/src/block').LabColor}
	 */
	#randomColor() {
		const rndColor = new RGBColor(Math.random() * 255, Math.random() * 255, Math.random() * 255);

		return rndColor.toLabColor();
	}

	/**
	 * @param  {import('shared/src/block').LabColor} colorA
	 * @param  {import('shared/src/block').LabColor} colorB
	 *
	 * @return {number}
	 */
	#distanceSquared(colorA, colorB) {

		const l = colorB.l - colorA.l;
		const a = colorB.a - colorA.a;
		const b = colorB.b - colorA.b;

		return l * l + a * a + b * b;
	}


	/**
	 * @return {import('shared/src/block').LabColor[]}
	 */
	findMissing() {
		// Copy colors so we can modify it
		const colors = Array.from(this.#colors);
		const missingColors = [];

		for (let c = 0; c < 5; c++) {
			let mostDistant = null;
			let mostDistantDistance = 0;

			for (let i = 0;  i < 2000; i++) {
				const rndColor = this.#randomColor();
				let leastDistantDistance = Infinity;

				for (const color of colors) {
					const distance = this.#distanceSquared(color, rndColor);

					if (distance < leastDistantDistance) {
						leastDistantDistance = distance;
					}
				}

				if (leastDistantDistance > mostDistantDistance) {
					console.log('rndColor', rndColor.l, rndColor.a, rndColor.b);
					mostDistant = rndColor;
					mostDistantDistance = leastDistantDistance;
				} 
			}

			if (mostDistant == null) {
				console.log('No colors?');
				break;
			}

			console.log('---');

			missingColors.push(mostDistant);
			colors.push(mostDistant);
		}

		return missingColors;
	}
}
