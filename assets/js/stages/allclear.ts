import { clear, draw, grid, sequence, step, view, type Stage } from '../board';

// A phone keypad: press Enter on keys 1-5-5-5-2-0-0 (cell 11 is the 0 key).
export default (): Stage => {
	const g = grid(3, 4, [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1]);
	const v = view();
	v.allclear = true;
	const entered = sequence([1, 5, 5, 5, 2, 11, 11]);
	let here = 4;
	draw(v.boxes[0], g, here, 3, 3);
	return {
		view: v,
		key(e) {
			if (e.key === 'Enter') {
				if (entered(here + 1))
					clear(v, '全ステージクリアおめでとうございます！共有用URLをコピーしてクリア画像をシェアできます。遊んでいただきありがとうございました！');
				return;
			}
			const n = step(g, here, e);
			if (n === undefined) return;
			here = n;
			draw(v.boxes[0], g, here, 3, 3);
		},
	};
};
