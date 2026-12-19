import { aim, clear, dirOf, draw, grid, neighbor, pointOf, view, type Stage } from '../board';
import ue from '../../img/icon/ue.png';

// Walking into a wall (1) pushes it. `reach`: how far ahead an empty cell may be (9-1: the whole row, 9-2: one cell).
const push = (reach: number) => (): Stage => {
	const g = grid(5, 5, [0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1], { 9: 'S', 23: 'G' });
	const v = view(1, [{ src: ue }]);
	let here = 9;
	const render = () => {
		draw(v.boxes[0], g, here, 6, 3);
		aim(v.arrows[0], pointOf(g, here), pointOf(g, 23));
		if (here === 23) clear(v, 'Number: 2');
	};
	render();
	return {
		view: v,
		key(e) {
			const d = dirOf(e);
			const n = d === undefined ? undefined : neighbor(g, here, d);
			if (d === undefined || n === undefined) return;
			if (g.cells[n] === 1) {
				for (let k = 2; ; k++) {
					const far = k > reach ? undefined : neighbor(g, here, d, k);
					if (far === undefined) return;
					if (g.cells[far] === 0) {
						g.cells[n] = 0;
						g.cells[far] = 1;
						break;
					}
				}
			}
			here = n;
			render();
		},
	};
};

export const stage9_1 = push(Infinity);
export const stage9_2 = push(2);
