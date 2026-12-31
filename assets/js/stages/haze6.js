import $ from 'jquery';

import 'normalize.css'
import "/assets/css/haze.scss"
import "/assets/js/touch.ts"
import { showClear } from '../clear';

let displayHere = () => {
	$('.box').css('border', '1px solid black');
	if (cells[here] == 0) {
		$('.box').css('background-color', 'white');
	} else {
		$('.box').css('background-color', 'black');
	}
	if (isRight()) {
		if (cells[here + 1] == 1) {
			$('.box').css('border-right', '3px solid black');
		}
	} else {
		$('.box').css('border-right', '3px solid black');
	}
	if (isLeft()) {
		if (cells[here - 1] == 1) {
			$('.box').css('border-left', '3px solid black');
		}
	} else {
		$('.box').css('border-left', '3px solid black');
	}
	if (isUp()) {
		if (cells[here - width] == 1) {
			$('.box').css('border-top', '3px solid black');
		}
	} else {
		$('.box').css('border-top', '3px solid black');
	}
	if (isDown()) {
		if (cells[here + width] == 1) {
			$('.box').css('border-bottom', '3px solid black');
		}
	} else {
		$('.box').css('border-bottom', '3px solid black');
	}

	switch (here) {
		case 4:
		case 5:
			$('.box').css('border-bottom', '3px solid black');
			break;
		case 10:
		case 11:
			$('.box').css('border-bottom', '3px solid black');
			$('.box').css('border-top', '3px solid black');
			break;
		case 16:
		case 17:
			$('.box').css('border-top', '3px solid black');
			break;
	}
};

let isRight = () => {
	return here % width != width - 1;
};
let isLeft = () => {
	return here % width != 0;
};
let isUp = () => {
	return here > width - 1;
};
let isDown = () => {
	return here < width * (height - 1);
};

let canRight = () => {
	let flag = false;
	if (isRight()) {
		if (cells[here + 1] == 0) {
			flag = true;
		}
	}
	return flag;
};
let canLeft = () => {
	let flag = false;
	if (isLeft()) {
		if (cells[here - 1] == 0) {
			flag = true;
		}
	}
	return flag;
};
let canUp = () => {
	let flag = false;
	if (isUp()) {
		let mini_flag = true;
		switch (here) {
			case 10:
			case 11:
			case 16:
			case 17:
				mini_flag = false;
		}
		if (cells[here - width] == 0 && mini_flag) {
			flag = true;
		}
	}
	return flag;
};
let canDown = () => {
	let flag = false;
	if (isDown()) {
		let mini_flag = true;
		switch (here) {
			case 10:
			case 11:
			case 4:
			case 5:
				mini_flag = false;
		}
		if (cells[here + width] == 0 && mini_flag) {
			flag = true;
		}
	}
	return flag;
};

let width = 6;
let height = 6;
let cells = [
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	0,
	1,
	1,
	0,
	1,
	1,
	0,
	1,
	1,
	0,
	1,
	1,
	0,
	0,
	0,
	0,
	0,
	0,
];
let here = 0;
let point = [here % width, Math.floor(here / width)];
let clear_flag = false;
let check = [67, 69, 76, 76];
let cnt = 0;

displayHere();

$('html').keyup(
	((e) => {
		if (!clear_flag) {
			switch (e.which) {
				case 39: // Key[→]
					if (canRight()) {
						here++;
						point[0]++;
						displayHere();
					}
					break;

				case 37: // Key[←]
					if (canLeft()) {
						here--;
						point[0]--;
						displayHere();
					}
					break;

				case 38: // Key[↑]
					if (canUp()) {
						here -= width;
						point[1]--;
						displayHere();
					}
					break;

				case 40: // Key[↓]
					if (canDown()) {
						here += width;
						point[1]++;
						displayHere();
					}
					break;

				default:
					if (check[cnt] == e.which) cnt++;
					else cnt = 0;

					if (cnt == 4) {
						showClear('Number: 1', { label: 'STAGE 7 へ進む', href: '/stages/stage7.html' });
						clear_flag = true;
					}
					break;
			}
		}
	})
);
