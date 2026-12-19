import { clear, dirOf, letterOf, sequence, view, type Dir, type Stage } from '../board';

// The board is one face of a die; walking off an edge rolls onto the touching face.
// A cell is [0] wall, [1] floor, or [2, top, right, bottom, left] floor with walls on the sides marked 1.
type Cell = number[];

const W = 3;
const H = 3;
const face1: Cell[] = [[1], [1], [1], [1], [2, 1, 0, 0, 0], [2, 1, 0, 0, 0], [1], [0], [0]];
const face3: Cell[] = [[1], [1], [1], [1], [0], [1], [1], [1], [1]];
const face4: Cell[] = [[1], [1], [1], [0], [1], [0], [0], [1], [0]];
const face5: Cell[] = [[1], [1], [1], [2, 0, 0, 1, 0], [2, 1, 0, 1, 0], [2, 1, 0, 0, 0], [1], [1], [1]];
const FACES = [face1, face1, face3, face4, face5, face4];
/** For each face (1-6) and side (up, right, down, left): [touching face, its quarter turns]. */
const TOUCHING: [number, number][][] = [
	[[3, 3], [2, 0], [5, 3], [4, 0]],
	[[3, 0], [6, 0], [5, 2], [1, 0]],
	[[4, 2], [6, 3], [2, 0], [1, 1]],
	[[3, 2], [1, 0], [5, 0], [6, 0]],
	[[4, 0], [1, 1], [2, 2], [6, 3]],
	[[3, 1], [4, 0], [5, 1], [2, 0]],
];
const DELTA = [-W, 1, W, -1];
/** Where walking off each edge lands on the next face. */
const WRAP = [(H - 1) * W, -(W - 1), -(H - 1) * W, W - 1];

/** Rotate a face clockwise `times` quarter turns. */
const rotate = (face: Cell[], times: number): Cell[] => {
	for (; times > 0; times--) {
		const r: Cell[] = [];
		face.forEach((c, i) => {
			r[(i % W) * W - Math.floor(i / W) + W - 1] = c[0] === 2 ? [2, c[4], c[1], c[2], c[3]] : [c[0]];
		});
		face = r;
	}
	return face;
};

const onBoard = (i: number, dir: Dir) =>
	[i > W - 1, i % W !== W - 1, i < W * (H - 1), i % W !== 0][dir];
/** Whether `c` can be entered moving in `dir`, i.e. it is floor without a wall on the side faced. */
const enterable = (c: Cell, dir: Dir) => c[0] === 1 || (c[0] === 2 && c[((dir + 2) % 4) + 1] !== 1);

export default (): Stage => {
	const v = view();
	const box = v.boxes[0];
	const words = ['DICE', 'DIE', 'SAIKORO'].map((w) => sequence([...w]));
	let status: [number, number] = [1, 0];
	let face = face1;
	let here = 4;

	const touching = (dir: Dir): [number, number] => {
		const [f, turns] = TOUCHING[status[0] - 1][(((dir - status[1]) % 4) + 4) % 4];
		return [f, (turns + status[1]) % 4];
	};
	const render = () => {
		const c = face[here];
		box.bg = c[0] === 0 ? 'black' : 'white';
		box.borders = ([0, 1, 2, 3] as Dir[]).map((d) => {
			if (c[0] === 2 && c[d + 1] === 1) return 3;
			if (!onBoard(here, d)) return 3;
			const n = face[here + DELTA[d]];
			return n[0] === 0 || (n[0] === 2 && n[((d + 2) % 4) + 1] === 1) ? 3 : 1;
		});
	};
	render();

	return {
		view: v,
		key(e) {
			const letter = letterOf(e);
			if (letter) {
				if (words.map((w) => w(letter)).some(Boolean)) clear(v, 'Number: 9');
				return;
			}
			const d = dirOf(e);
			if (d === undefined) return;
			if (onBoard(here, d)) {
				const blocked = face[here][0] === 2 && face[here][d + 1] === 1;
				if (blocked || !enterable(face[here + DELTA[d]], d)) return;
				here += DELTA[d];
			} else {
				const next = touching(d);
				const nextFace = rotate(FACES[next[0] - 1], next[1]);
				if (!enterable(nextFace[here + WRAP[d]], d)) return;
				here += WRAP[d];
				status = next;
				face = nextFace;
			}
			render();
		},
	};
};
