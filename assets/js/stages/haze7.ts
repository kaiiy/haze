import { clear, draw, grid, letterOf, sequence, step, view, type Stage } from '../board';

export default (): Stage => {
	// prettier-ignore
	const g = grid(11, 7, [
		0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0,
		0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0,
		0, 1, 0, 1, 0, 0, 0, 1, 0, 0, 0,
		0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0,
		0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 0,
		0, 1, 0, 1, 0, 1, 0, 1, 0, 0, 0,
		0, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0,
	], { 0: 'L', 2: 'I', 4: 'S', 6: 'T', 8: 'E', 10: 'N' }, { 27: [2], 38: [0], 53: [2], 64: [0] });
	const v = view();
	const typed = sequence([...'SILENT']);
	let here = 4;
	draw(v.boxes[0], g, here, 3, 3);
	return {
		view: v,
		key(e) {
			const letter = letterOf(e);
			if (letter) {
				if (typed(letter)) clear(v, 'Number: 5');
				return;
			}
			const n = step(g, here, e);
			if (n === undefined) return;
			here = n;
			draw(v.boxes[0], g, here, 3, 3);
		},
	};
};
