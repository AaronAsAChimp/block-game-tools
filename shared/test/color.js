import test from 'ava';

import {RGBColor, RGBAColor, XYZColor, LabColor} from '../src/color.js';

test('an RGB color from an integer', t => {
	// Arrange
	const integer = 0x123456;

	// Act
	const color = RGBColor.fromInteger(integer);

	// Assert
	t.is(color.r, 0x12, 'check that the red component is correct.');
	t.is(color.g, 0x34, 'check that the green component is correct.');
	t.is(color.b, 0x56, 'check that the blue component is correct.');
});

test('an RGBA color from an integer', t => {
	// Arrange
	const integer = 0x12345678;

	// Act
	const color = RGBAColor.fromInteger(integer);

	// Assert
	t.is(color.r, 0x12, 'check that the red component is correct.');
	t.is(color.g, 0x34, 'check that the green component is correct.');
	t.is(color.b, 0x56, 'check that the blue component is correct.');
	t.is(color.a, 0x78, 'check that the alpha component is correct.');
});

test('an RGB color is not negative for some reason', t => {
	// Arrange
	const color = new RGBColor(137, 10, 249);

	// rndColor RGBColor {
	//   r: 137.75538389722706,
	//   g: 10.952822778361115,
	//   b: 249.9925216220966
	// }
	// rndColor-2 RGBColor {
	//   r: -1712.104557778223,
	//   g: 182.646866371621,
	//   b: 244.95168761158985
	// }
	// rndColor-2.1 #-6b0b7f5

	// Act
	const roundTripped = color.toLabColor().toRGBColor();

	// Assert
	t.is(Math.abs(137 - roundTripped.r) < 0.1, true);
	t.is(Math.abs( 10 - roundTripped.g) < 0.1, true);
	t.is(Math.abs(249 - roundTripped.b) < 0.1, true);
});


test('an RGB color converts to XYZColor', t => {
	// Arrange
	const color = new RGBColor(255, 0, 0);

	// Act
	const roundTripped = color.toXYZColor();

	// Assert
	t.is(0.4125 - roundTripped.x < 0.0001, true);
	t.is(0.2127 - roundTripped.y < 0.0001, true);
	t.is(0.01933 - roundTripped.z < 0.00001, true);
});

test('an XYZ color converts to an RGBColor', t => {
	// Arrange
	const color = new XYZColor(0.4125, 0.2127, 0.01933);

	// Act
	const roundTripped = color.toRGBColor();

	// Assert
	t.is(Math.abs(255 - roundTripped.r) < 0.1, true, `Red component should be 255 but is ${roundTripped.r}`);
	t.is(Math.abs(0 - roundTripped.g) < 0.1, true, `Green component should be 0 but is ${roundTripped.g}`);
	t.is(Math.abs(0 - roundTripped.b) < 0.1, true, `Blue component should be 0 but is ${roundTripped.b}`);
});

test('an CIELab color converts to an XYZColor', t => {
	// Arrange
	const color = new LabColor(40.818, 50.117, 38.384);

	// Act
	const roundTripped = color.toXYZColor();

	// Assert
	t.is(Math.abs(0.1953 - roundTripped.x) < 0.01, true, `X component should be 0.1953 but is ${roundTripped.x}`);
	t.is(Math.abs(0.1175 - roundTripped.y) < 0.01, true, `Y component should be 0.1130 but is ${roundTripped.y}`);
	t.is(Math.abs(0.0288 - roundTripped.z) < 0.01, true, `Z component should be 0.0286 but is ${roundTripped.z}`);
});

test('an RGB color to CSS when components have fractional parts', t => {
	// Arrange
	const color = new RGBColor(33.333, 33.333, 33.333);

	// Act
	const css = color.toCSS();

	// Assert
	t.is(css, '#212121', 'check that the CSS output is correct.');
});

