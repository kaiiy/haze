/** Stage ids in playing order. They are also the last part of the URL: /stages/4-1 */
export const STAGE_IDS = ['1', '2', '3', '4-1', '4-2', '4-3', '5', '6', '7', '8', '9-1', '9-2', '10'] as const;
export type StageId = (typeof STAGE_IDS)[number];

export type NextLink = { label: string; to: string };

/** Where the clear screen of stage `id` leads. */
export const nextOf = (id: StageId): NextLink => {
	const next = STAGE_IDS[STAGE_IDS.indexOf(id) + 1];
	return next ? { label: `STAGE ${next} へ進む`, to: `/stages/${next}` } : { label: 'ALL CLEAR へ進む', to: '/allclear' };
};
