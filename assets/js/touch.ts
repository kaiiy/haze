// スマホ・タブレット用の画面上の操作ボタン。
// 押されたキーを keyup イベントとして流すので、各ステージの処理はキーボード操作と共通。
// 表示するキーから解き方が推測されないよう、全ステージで同じボタンを出す。

type Key = { label: string; key: string; code: number; name?: string };

const letterRows = ["QWERTYUIOP", "ASDFGHJKL", "ZXCVBNM"];

const arrows: Key[] = [
	{ label: "↑", key: "ArrowUp", code: 38, name: "上" },
	{ label: "←", key: "ArrowLeft", code: 37, name: "左" },
	{ label: "↓", key: "ArrowDown", code: 40, name: "下" },
	{ label: "→", key: "ArrowRight", code: 39, name: "右" },
];

const commands: Key[] = [
	{ label: "Enter", key: "Enter", code: 13 },
	{ label: "⌫", key: "Backspace", code: 8, name: "1文字消す" },
];

const press = ({ key, code }: Key) => {
	// KeyboardEvent の which / keyCode は読み取り専用なので、汎用の Event に付ける
	const event = Object.assign(new Event("keyup", { bubbles: true }), {
		key,
		which: code,
		keyCode: code,
	});
	document.documentElement.dispatchEvent(event);
};

const createButton = (key: Key) => {
	const button = document.createElement("button");
	button.type = "button";
	button.className = `touch-key touch-key-${key.key.toLowerCase()}`;
	button.textContent = key.label;
	if (key.name) button.setAttribute("aria-label", key.name);
	// フォーカスが移ると、外付けキーボードの Enter でボタンも押されてしまう
	button.addEventListener("mousedown", (e) => e.preventDefault());
	button.addEventListener("click", () => press(key));
	return button;
};

const createGroup = (className: string, children: HTMLElement[]) => {
	const group = document.createElement("div");
	group.className = className;
	group.append(...children);
	return group;
};

const createLetterRow = (letters: string) => {
	const buttons = [...letters].map((letter) =>
		createButton({
			label: letter,
			key: letter.toLowerCase(),
			code: letter.charCodeAt(0),
		}),
	);
	// 横向きでは5文字ずつに折り返す
	return createGroup("touch-row", [
		createGroup("touch-half", buttons.slice(0, 5)),
		createGroup("touch-half", buttons.slice(5)),
	]);
};

document.body.append(
	createGroup("touch-controls", [
		createGroup("touch-move", [...arrows, ...commands].map(createButton)),
		createGroup("touch-letters", letterRows.map(createLetterRow)),
	]),
);
