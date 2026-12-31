import { clear, draw, grid, step, view, type Stage } from '../board';

// Every cell walked off becomes a wall; clear once only the current cell is left.
export default (): Stage => {
	// prettier-ignore
	const g = grid(7, 7, [
		0, 0, 0, 0, 0, 0, 0,
		0, 0, 1, 0, 0, 0, 0,
		1, 0, 0, 0, 1, 0, 1,
		0, 0, 0, 0, 0, 0, 0,
		0, 1, 0, 1, 0, 1, 0,
		0, 0, 0, 0, 0, 0, 0,
		1, 0, 0, 0, 0, 0, 1,
	]);
	const v = view();
	let here = 34;
	draw(v.boxes[0], g, here, 6, 3);
	return {
		view: v,
		key(e) {
			const n = step(g, here, e);
			if (n === undefined) return;
			g.cells[here] = 1;
			here = n;
			draw(v.boxes[0], g, here, 6, 3);
			if (g.cells.filter((c) => c === 0).length === 1) {
				v.boxes[0].bg = 'black';
				clear(v, 'Number: 4');
			}
		},
	};
};
