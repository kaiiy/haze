type ClearLink = { label: string; href: string };

const MENU_LINK: ClearLink = { label: "メニューに戻る", href: "/index.html" };

/** クリア画面に文と移動先のボタンを出す。何度呼んでも表示は1回だけ作る。 */
export const showClear = (message: string, next?: ClearLink): void => {
	const overlay = document.querySelector<HTMLElement>(".displayClear");
	if (!overlay || overlay.classList.contains("is-shown")) return;

	const text = document.createElement("p");
	text.className = "clear-message";
	text.textContent = message;

	const links = document.createElement("div");
	links.className = "clear-links";
	for (const { label, href } of next ? [next, MENU_LINK] : [MENU_LINK]) {
		const link = document.createElement("a");
		link.className = "link-button";
		link.textContent = label;
		link.href = href;
		links.append(link);
	}

	// クリア画面の下に隠れる「メニューに戻る」を、Tabキーの移動先から外す
	document.querySelector(".menu-img")?.closest("a")?.setAttribute("tabindex", "-1");

	overlay.append(text, links);
	overlay.classList.add("is-shown");
};
