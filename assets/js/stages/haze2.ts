import { clear, draw, grid, letterOf, step, view, type Stage } from '../board';

// The cross of floor cells takes these letters, each typed while standing on it.
const LETTERS: Record<number, string> = { 7: 'O', 11: 'T', 12: 'A', 13: 'R', 14: 'T', 17: 'L' };

export default (): Stage => {
	// prettier-ignore
	const g = grid(5, 4, [
		1, 1, 0, 1, 1,
		1, 1, 0, 1, 1,
		0, 0, 0, 0, 0,
		1, 1, 0, 1, 1,
	], { 2: 'G', 10: 'S' });
	const v = view();
	let here = 10;
	draw(v.boxes[0], g, here, 3, 3);
	return {
		view: v,
		key(e) {
			const n = step(g, here, e);
			if (n !== undefined) here = n;
			else if (LETTERS[here] && letterOf(e) === LETTERS[here]) g.labels[here] = LETTERS[here];
			else return;
			draw(v.boxes[0], g, here, 3, 3);
			if (Object.keys(LETTERS).every((i) => g.labels[+i] !== '')) clear(v, 'Number: 3');
		},
	};
};
