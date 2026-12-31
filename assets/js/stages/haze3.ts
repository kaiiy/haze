import { aim, clear, draw, grid, letterOf, pointOf, step, view, type Point, type Stage } from '../board';
import ue from '../../img/icon/ue.png';
import ue2 from '../../img/icon/ue2.png';
import ue3 from '../../img/icon/ue3.png';
import ue4 from '../../img/icon/ue4.png';
import ue5 from '../../img/icon/ue5.png';
import ue6 from '../../img/icon/ue6.png';

const ANSWER = 'SQUARE';
// Drawn bottom to top: ue6 ... ue.
const ARROWS: [string, string, Point][] = [
	['ue-img6', ue6, [4, 0]],
	['ue-img5', ue5, [5, 2]],
	['ue-img4', ue4, [0, 0]],
	['ue-img3', ue3, [2, 3]],
	['ue-img2', ue2, [4, 2]],
	['ue-img', ue, [0, 3]],
];

export default (): Stage => {
	// prettier-ignore
	const g = grid(6, 5, [
		0, 0, 0, 0, 0, 0,
		0, 0, 0, 0, 0, 0,
		0, 0, 0, 0, 0, 0,
		0, 0, 0, 0, 0, 0,
		0, 0, 1, 1, 1, 1,
	], { 6: 'G', 18: 'S' });
	const v = view(1, ARROWS.map(([id, src]) => ({ id, src })));
	v.typed = 0;
	let here = 18;
	let typed = '';
	const render = () => {
		draw(v.boxes[0], g, here, 3, 3);
		v.arrows.forEach((a, i) => aim(a, pointOf(g, here), ARROWS[i][2]));
	};
	render();
	return {
		view: v,
		key(e) {
			const n = step(g, here, e);
			const letter = letterOf(e);
			if (n !== undefined) {
				here = n;
				render();
			} else if (e.key === 'Backspace') {
				typed = typed.slice(0, -1);
			} else if (letter) {
				if (typed.length < ANSWER.length) typed += letter;
				if (typed === ANSWER) clear(v, 'Number: 2');
			}
			v.typed = typed.length;
		},
	};
};
