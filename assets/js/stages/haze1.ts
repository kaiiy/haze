import { clear, draw, grid, step, view, type Stage } from '../board';

export default (): Stage => {
	const g = grid(4, 4, [0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0], { 0: 'S', 14: 'G' });
	const v = view();
	let here = 0;
	draw(v.boxes[0], g, here, 6, 6);
	return {
		view: v,
		key(e) {
			const n = step(g, here, e);
			if (n === undefined) return;
			here = n;
			draw(v.boxes[0], g, here, 6, 6);
			if (here === 14) clear(v, 'Number: 5');
		},
	};
};
