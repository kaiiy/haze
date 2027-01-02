import 'normalize.css';
import '../css/index.scss';
import '../css/haze.scss';
import { createApp, h } from 'vue';
import { createRouter, createWebHistory, RouterView, type RouteLocation } from 'vue-router';
import Top from '../vue/top.vue';
import Hint from '../vue/hint.vue';
import StageView from '../vue/stage.vue';
import type { Stage } from './board';
import { nextOf, type StageId } from './order';
import haze1 from './stages/haze1';
import haze2 from './stages/haze2';
import haze3 from './stages/haze3';
import { stage4_1, stage4_2, stage4_3 } from './stages/haze4';
import haze5 from './stages/haze5';
import haze6 from './stages/haze6';
import haze7 from './stages/haze7';
import haze8 from './stages/haze8';
import { stage9_1, stage9_2 } from './stages/haze9';
import haze10 from './stages/haze10';
import allclear from './stages/allclear';

const STAGES: Record<StageId, () => Stage> = {
	'1': haze1,
	'2': haze2,
	'3': haze3,
	'4-1': stage4_1,
	'4-2': stage4_2,
	'4-3': stage4_3,
	'5': haze5,
	'6': haze6,
	'7': haze7,
	'8': haze8,
	'9-1': stage9_1,
	'9-2': stage9_2,
	'10': haze10,
};

const MENU_TITLE = 'HAZE | 謎解きゲーム';
const LEGACY: Record<string, string> = { '/index.html': '/', '/hint.html': '/hint', '/allclear.html': '/allclear' };

/** Old multi-page URLs (/stages/stage4_1.html, /hint.html, ...) and anything unknown. */
const redirect = (to: RouteLocation) => {
	const stage = to.path.match(/^\/stages\/stage(\d+(?:_\d)?)\.html$/);
	return stage ? `/stages/${stage[1].replace('_', '-')}` : (LEGACY[to.path] ?? '/');
};

const router = createRouter({
	history: createWebHistory(),
	routes: [
		{ path: '/', component: Top, props: { page: 'top' }, meta: { title: MENU_TITLE, layout: 'menu' } },
		{ path: '/about', component: Top, props: { page: 'about' }, meta: { title: MENU_TITLE, layout: 'menu' } },
		{ path: '/stages', component: Top, props: { page: 'stages' }, meta: { title: MENU_TITLE, layout: 'menu' } },
		{ path: '/hint', component: Hint, meta: { title: MENU_TITLE, layout: 'menu' } },
		{ path: '/allclear', component: StageView, props: { name: 'ALL CLEAR', create: allclear }, meta: { title: 'ALL CLEAR', layout: 'stage' } },
		{
			path: '/stages/:id',
			component: StageView,
			props: (to) => ({ id: to.params.id as string, name: `STAGE ${to.params.id}`, create: STAGES[to.params.id as StageId], next: nextOf(to.params.id as StageId) }),
			beforeEnter: (to) => (to.params.id as string) in STAGES || redirect(to),
			meta: { layout: 'stage' },
		},
		{ path: '/:path(.*)*', redirect },
	],
	scrollBehavior: (_to, _from, saved) => saved ?? { top: 0 },
});

router.afterEach((to) => {
	document.title = (to.meta.title as string | undefined) ?? `HAZE${to.params.id}`;
	document.body.className = to.meta.layout as string;
	// ステージ5は盤面が2つあり、寸法が違う
	document.body.classList.toggle('stage5', to.params.id === '5');
});

// Keyed by path so every visit to a stage starts it fresh.
createApp({ render: () => h(RouterView, null, { default: ({ Component, route }: any) => Component && h(Component, { key: route.path }) }) })
	.use(router)
	.mount('#app');
