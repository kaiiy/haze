import { reactive } from 'vue';

/** 0: up, 1: right, 2: down, 3: left */
export type Dir = 0 | 1 | 2 | 3;
export type Point = [number, number];

/** What one `.box` shows: the cell under the player. */
export type Box = { id?: string; bg: 'white' | 'black'; text: string; borders: number[] }; // px: top, right, bottom, left
export type Arrow = { id: string; src: string; angle: number; visible: boolean };
export type View = {
	boxes: Box[];
	arrows: Arrow[];
	/** Stage 3: how many letters have been typed. */
	typed?: number;
	/** Stages 4-2 / 4-3: true while the white button is off (walls can be walked through). */
	walking?: boolean;
	cleared: boolean;
	/** Text on the clear screen. */
	message: string;
	allclear?: boolean;
};
export type Stage = { view: View; key(e: KeyboardEvent): void; toggle?(walking: boolean): void };

/**
 * A board of `w` x `h` cells, indexed row by row.
 * cells: 0 floor, 1 wall, 2 empty slot (stage 4). fences: sides of a cell that block moves like a wall.
 */
export type Grid = { w: number; h: number; cells: number[]; labels: string[]; fences: Record<number, Dir[]> };

export const grid = (w: number, h: number, cells: number[], labels: Record<number, string> = {}, fences: Record<number, Dir[]> = {}): Grid => ({
	w,
	h,
	cells,
	labels: cells.map((_, i) => labels[i] ?? ''),
	fences,
});

export const view = (boxes = 1, arrows: Partial<Arrow>[] = []): View =>
	reactive({
		boxes: Array.from({ length: boxes }, (): Box => ({ bg: 'white', text: '', borders: [1, 1, 1, 1] })),
		arrows: arrows.map((a): Arrow => ({ id: 'ue-img', src: '', angle: 0, visible: true, ...a })),
		cleared: false,
		message: '',
	});

const DIRS: Record<string, Dir> = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 };
const DELTA: Point[] = [[0, -1], [1, 0], [0, 1], [-1, 0]];

export const dirOf = (e: KeyboardEvent): Dir | undefined => DIRS[e.key];
/** The upper-case letter of an A-Z key (what the old `e.which` 65-90 checks matched). */
export const letterOf = (e: KeyboardEvent) => (/^[a-z]$/i.test(e.key) ? e.key.toUpperCase() : undefined);

export const pointOf = (g: Grid, i: number): Point => [i % g.w, Math.floor(i / g.w)];

/** Index `dist` cells away from `i` in `dir`, or undefined past the board edge. */
export const neighbor = (g: Grid, i: number, dir: Dir, dist = 1) => {
	const [x, y] = pointOf(g, i);
	const nx = x + DELTA[dir][0] * dist;
	const ny = y + DELTA[dir][1] * dist;
	return nx >= 0 && nx < g.w && ny >= 0 && ny < g.h ? ny * g.w + nx : undefined;
};

const fenced = (g: Grid, i: number, dir: Dir) => g.fences[i]?.includes(dir) ?? false;

/** Where the arrow key `e` takes the player from `i` onto floor, if anywhere. */
export const step = (g: Grid, i: number, e: KeyboardEvent) => {
	const dir = dirOf(e);
	if (dir === undefined || fenced(g, i, dir)) return undefined;
	const n = neighbor(g, i, dir);
	return n !== undefined && g.cells[n] === 0 ? n : undefined;
};

/** Show cell `i`: wall sides `wall` px thick, board edges `edge` px, sides next to an empty slot none. */
export const draw = (box: Box, g: Grid, i: number, wall: number, edge: number) => {
	box.bg = g.cells[i] === 0 ? 'white' : 'black';
	box.text = g.labels[i];
	box.borders = ([0, 1, 2, 3] as Dir[]).map((dir) => {
		const n = neighbor(g, i, dir);
		if (n === undefined) return edge;
		if (fenced(g, i, dir) || g.cells[n] === 1) return wall;
		return g.cells[n] === 2 ? 0 : 1;
	});
};

/** Point the arrow from `p` toward `goal` (0deg = up, clockwise); hide it on the goal. */
export const aim = (a: Arrow, p: Point, goal: Point) => {
	const dx = goal[0] - p[0];
	const dy = goal[1] - p[1];
	a.visible = dx !== 0 || dy !== 0;
	if (a.visible) a.angle = (Math.atan2(dx, -dy) * 180) / Math.PI;
};

/** Match inputs against `seq` in a row; any wrong input starts over. Returns true once complete. */
export const sequence = <T>(seq: readonly T[]) => {
	let n = 0;
	return (input: T | undefined) => {
		n = input === seq[n] ? n + 1 : 0;
		return n === seq.length;
	};
};

export const clear = (v: View, message: string) => {
	v.cleared = true;
	v.message = message;
};
