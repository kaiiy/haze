import { aim, clear, draw, grid, neighbor, pointOf, step, view, type Dir, type Stage } from '../board';
import ue from '../../img/icon/ue.png';

// Sliding-tile stages: Enter slides the player's tile (with its S/G label) into the one empty slot (2) next to it.
// With `toggle`, the white button switches to walking through walls, where reaching G does not clear.
const slide = (cells: number[], labels: Record<number, string>, message: string, toggle: boolean): Stage => {
	const g = grid(4, 4, cells, labels);
	const v = view(1, [{ src: ue }]);
	if (toggle) v.walking = false;
	const find = (label: string) => g.labels.indexOf(label);
	let here = find('S');
	const render = () => {
		const goal = find('G');
		draw(v.boxes[0], g, here, 6, 3);
		aim(v.arrows[0], pointOf(g, here), pointOf(g, goal));
		if (here === goal && !v.walking) clear(v, message);
	};
	render();
	return {
		view: v,
		key(e) {
			if (e.key === 'Enter') {
				const slots = ([0, 1, 2, 3] as Dir[]).map((d) => neighbor(g, here, d)).filter((n) => n !== undefined && g.cells[n] === 2);
				if (slots.length === 1) {
					const n = slots[0]!;
					[g.cells[n], g.cells[here]] = [g.cells[here], 2];
					[g.labels[n], g.labels[here]] = [g.labels[here], ''];
					here = n;
				}
				render();
				return;
			}
			if (v.walking) {
				const d = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 }[e.key] as Dir | undefined;
				const n = d === undefined ? undefined : neighbor(g, here, d);
				if (n === undefined || g.cells[n] === 2) return;
				here = n;
			} else {
				const n = step(g, here, e);
				if (n === undefined) return;
				here = n;
			}
			render();
		},
		toggle: toggle
			? (walking) => {
					v.walking = walking;
					here = find('S');
					render();
				}
			: undefined,
	};
};

// prettier-ignore
export const stage4_1 = () => slide([
	0, 0, 0, 0,
	0, 0, 1, 0,
	1, 2, 0, 1,
	0, 0, 1, 1,
], { 0: 'S', 10: 'G' }, 'Number: 4', false);

// prettier-ignore
export const stage4_2 = () => slide([
	0, 0, 0, 0,
	1, 0, 1, 0,
	0, 1, 0, 0,
	0, 1, 2, 0,
], { 0: 'S', 8: 'G' }, 'Number: 1', true);

// prettier-ignore
export const stage4_3 = () => slide([
	0, 0, 0, 1,
	1, 0, 2, 1,
	1, 2, 2, 1,
	1, 2, 2, 0,
], { 0: 'S', 15: 'G' }, 'Number: 6', true);
