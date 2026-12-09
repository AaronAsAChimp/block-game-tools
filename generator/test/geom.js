import test from 'ava';

import {distance3D, crossProduct3D, dotProduct3D, isPointInSphere, determinant3x3, determinant4x4, isPointInTetrahedron} from '../src/geom.js';

test('calculate the distance between two 3D points', t => {
	// Arrange
	const origin = [
		2,
		-15,
		35
	];
	const point = [
		11,
		-27,
		15
	];

	// Act
	const distance = distance3D(origin, point);

	// Assert
	t.is(distance, 25, 'check the distance');
});

test('calculate the cross product of two 3D points', t => {
	// Arrange
	const origin = [
		1,
		2,
		3
	];
	const point = [
		5,
		7,
		11
	];
	const out = [
		0,
		0,
		0
	];

	// Act
	crossProduct3D(origin, point, out);

	// Assert
	t.deepEqual(out, [1, 4, -3], 'check the cross product');
});


test('calculate the dot product of two 3D points', t => {
	// Arrange
	const origin = [
		-10,
		10,
		-10
	];
	const point = [
		10,
		-10,
		10
	];

	// Act
	const distance = dotProduct3D(origin, point);

	// Assert
	t.is(distance, -300, 'check dot product');
});

test('check if a point is in a sphere', t => {
	// Arrange
	const point = [
		0.5,
		0.5,
		0.5
	];
	const center = [
		0,
		0,
		0
	];
	const radius = 1;

	// Act
	const inSphere = isPointInSphere(point, center, radius);

	// Assert
	t.is(inSphere, true, 'is the point in the sphere')
});

test('find the determinant of a 3x3 matrix', t => {
	// Arrange
	const mat = [
		1, 2, 1,
		0, 3, 4,
		3, 1, 4
	];

	// Act
	const determinant = determinant3x3(...mat);

	// Assert
	t.is(determinant, 23, 'is the determinant correct.')
});

test('find the determinant of a 4x4 matrix', t => {
	// Arrange
	const mat = [
		2, 0, 0, 0,
		3, 1, 0, 0,
		5, 6, 8, 0,
		7, 1, 5, 9
	];

	// Act
	const determinant = determinant4x4(...mat);

	// Assert
	t.is(determinant, 144, 'is the determinant correct.')
});

test('check if point is in a tetrahedron', t => {
	// Arrange
	const point = [0.2, 0.2, 0.2];
	const v1 = [0, 0, 0];
	const v2 = [1, 0, 0];
	const v3 = [0, 1, 0];
	const v4 = [0, 0, 1];

	// Act
	const inTetra = isPointInTetrahedron(point, v1, v2, v3, v4);

	// Assert
	t.is(inTetra, true, 'is point in the tetrahedron.')
});

test('check if point is not in a tetrahedron', t => {
	// Arrange
	const point = [1.5, 1.5, 1.5];
	const v1 = [0, 0, 0];
	const v2 = [1, 0, 0];
	const v3 = [0, 1, 0];
	const v4 = [0, 0, 1];

	// Act
	const inTetra = isPointInTetrahedron(point, v1, v2, v3, v4);

	// Assert
	t.is(inTetra, false, 'is point in the tetrahedron.')
});


test('check if tetrahedron winding order matters', t => {
	// Arrange
	const point = [ 24.37276775010583, 58.176531430455015, 58.33732155629468 ];
	const v1 = [ -86.1827164205346, 0, 296.81611186148865 ];
	const v2 = [ 26.5189707930667, 44.52290025982442, 31.331297181742112 ];
	const v3 = [ -48.46142628637462, 74.67746588290467, 70.75868496709718 ];
	const v4 = [ -25.839562586710272, 56.647248987587986, 53.324903274598825 ];

	// Act
	const inTetra = isPointInTetrahedron(point, v1, v2, v3, v4);

	// Assert
	t.is(inTetra, true, 'is point in the tetrahedron.')
});

