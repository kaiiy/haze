import { clear, dirOf, draw, grid, letterOf, sequence, step, view, type Stage } from '../board';

export default (): Stage => {
	// prettier-ignore
	const g = grid(6, 6, [
		0, 0, 0, 0, 0, 0,
		0, 1, 1, 0, 0, 0,
		0, 0, 0, 0, 0, 0,
		0, 1, 1, 0, 1, 1,
		0, 1, 1, 0, 1, 1,
		0, 0, 0, 0, 0, 0,
	], {}, { 4: [2], 5: [2], 10: [0, 2], 11: [0, 2], 16: [0], 17: [0] });
	const v = view();
	const typed = sequence([...'CELL']);
	let here = 0;
	draw(v.boxes[0], g, here, 3, 3);
	return {
		view: v,
		key(e) {
			if (dirOf(e) === undefined) {
				// Any other key counts, so a non-letter starts the word over.
				if (typed(letterOf(e))) clear(v, 'Number: 1');
				return;
			}
			const n = step(g, here, e);
			if (n === undefined) return;
			here = n;
			draw(v.boxes[0], g, here, 3, 3);
		},
	};
};
