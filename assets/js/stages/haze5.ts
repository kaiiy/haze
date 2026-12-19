import { aim, clear, draw, grid, pointOf, step, view, type Point, type Stage } from '../board';
import ue from '../../img/icon/ue.png';

// Two boards moved by the same keys. Kept from the original: clearing is only checked when the right board moves.
const ARROW_OFFSET = 'calc(44vw - 30vh - 8.3553vh)';

export default (): Stage => {
	// prettier-ignore
	const cells = () => [
		0, 0, 0, 0, 0,
		0, 0, 0, 0, 0,
		0, 1, 0, 0, 0,
		0, 0, 0, 0, 0,
	];
	const boards = [
		{ g: grid(5, 4, cells(), { 3: 'G', 6: 'S' }), here: 6, goal: [3, 0] as Point },
		{ g: grid(5, 4, cells(), { 5: 'G', 9: 'S' }), here: 9, goal: [0, 1] as Point },
	];
	const v = view(2, [
		{ id: 'ue-img', src: ue, style: { left: ARROW_OFFSET, right: 'auto' } },
		{ id: 'ue-img2', src: ue, style: { left: 'auto', right: ARROW_OFFSET } },
	]);
	v.boxes[0].id = 'box-1';
	v.boxes[1].id = 'box-2';
	const render = (i: number) => {
		const b = boards[i];
		draw(v.boxes[i], b.g, b.here, 6, 3);
		aim(v.arrows[i], pointOf(b.g, b.here), b.goal);
	};
	render(0);
	render(1);
	return {
		view: v,
		key(e) {
			boards.forEach((b, i) => {
				const n = step(b.g, b.here, e);
				if (n === undefined) return;
				b.here = n;
				render(i);
				if (i === 1 && !v.arrows[0].visible && !v.arrows[1].visible) clear(v, 'Number: 3');
			});
		},
	};
};
