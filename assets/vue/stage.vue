<template>
  <img v-for="a in v.arrows" v-show="a.visible" :key="a.id" :id="a.id" :src="a.src" class="img-arrow"
    :style="{ transform: `rotate(${a.angle}deg)` }" />
  <button v-if="v.walking !== undefined" type="button" class="buttonWB" :class="v.walking ? 'changeWB' : 'changeW'"
    aria-label="丸を切り替える" :aria-pressed="v.walking" @mousedown.prevent @click="toggleButton"
    @keydown.enter.stop @keydown.space.stop @keyup.enter.stop @keyup.space.stop></button>
  <div v-for="(b, i) in v.boxes" :key="i" :id="b.id" :class="b.id ? 'box2' : 'box'"
    :style="{ backgroundColor: b.bg, borderWidth: b.borders.map((px) => `${px}px`).join(' ') }">{{ b.text }}</div>
  <div v-if="v.typed !== undefined" class="wrap">
    <template v-for="n in 6" :key="n"><span :id="`span-${n}`" :style="{ opacity: n <= v.typed ? 1 : 0 }">＊</span>{{ ' ' }}</template>
  </div>
  <!-- クリア画面の下に隠れたら、Tabキーの移動先から外す -->
  <router-link to="/stages" class="menu-link" aria-label="メニューに戻る" :tabindex="v.cleared ? -1 : undefined"></router-link>
  <div class="stage-name">{{ name }}</div>
  <touch-controls @press="press" />
  <div v-if="v.cleared" class="displayClear is-shown">
    <img v-if="v.allclear" src="../img/allclear.png" alt="" id="allclear" />
    <img v-else src="../img/clear.svg" alt="" />
    <p class="clear-message">{{ v.message }}</p>
    <div class="clear-links">
      <router-link v-if="next" class="link-button" :to="next.to">{{ next.label }}</router-link>
      <a class="link-button" :href="shareUrl" target="_blank" rel="noopener noreferrer">Xで共有</a>
      <router-link class="link-button" to="/stages">メニューに戻る</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import type { Stage } from '../js/board';
import type { NextLink } from '../js/order';
import TouchControls from './touch.vue';

const props = defineProps<{ id?: string; name: string; create: () => Stage; next?: NextLink }>();
const stage = props.create();
const v = stage.view;

const SHARE_ORIGIN = 'https://haze.kaiix.dev';
const sharePageUrl = props.id ? `${SHARE_ORIGIN}/stages/${props.id}` : `${SHARE_ORIGIN}/clear`;
const shareText = props.id ? `HAZE STAGE ${props.id} をクリアしました！` : 'HAZE 全問正解！';
const shareUrl = `https://x.com/intent/post?url=${encodeURIComponent(sharePageUrl)}&text=${encodeURIComponent(shareText)}`;

const input = (e: KeyboardEvent) => {
  if (!v.cleared) stage.key(e);
};
const press = (key: string) => input(new KeyboardEvent('keyup', { key }));
const toggle = (walking: boolean) => {
  if (!v.cleared) stage.toggle?.(walking);
};
const toggleButton = (e: MouseEvent) => {
  toggle(!v.walking);
  (e.currentTarget as HTMLElement).blur();
};

// リンクを Enter で開くと、キーを離した時の keyup が次のステージに届く。
// このステージで押し始めたキーだけを入力として扱う。
const held = new Set<string>();
const onKeydown = (e: KeyboardEvent) => {
  if (!e.repeat) held.add(e.code);
};
const onKeyup = (e: KeyboardEvent) => {
  if (held.delete(e.code)) input(e);
};

// スマホ・タブレット: ボタンのほかに、画面のスワイプでも1マスずつ動かせる
const SWIPE_PX = 30;
let swipe: { id: number; x: number; y: number } | undefined;
const onPointerdown = (e: PointerEvent) => {
  const onControl = (e.target as Element).closest('.touch-controls, .displayClear, a, .buttonWB');
  swipe = e.pointerType === 'touch' && e.isPrimary && !onControl ? { id: e.pointerId, x: e.clientX, y: e.clientY } : undefined;
};
// ブラウザにスクロールとして扱わせない。扱わせると、スワイプ直後の最初のタップが無視される
const onTouchmove = (e: TouchEvent) => {
  if (swipe && e.touches.length === 1 && e.cancelable) e.preventDefault();
};
const onPointerup = (e: PointerEvent) => {
  if (swipe?.id !== e.pointerId) return;
  const dx = e.clientX - swipe.x;
  const dy = e.clientY - swipe.y;
  swipe = undefined;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_PX) return;
  if (Math.abs(dx) > Math.abs(dy)) press(dx > 0 ? 'ArrowRight' : 'ArrowLeft');
  else press(dy > 0 ? 'ArrowDown' : 'ArrowUp');
};
onMounted(() => {
  window.addEventListener('pointerdown', onPointerdown);
  window.addEventListener('pointerup', onPointerup);
  window.addEventListener('touchmove', onTouchmove, { passive: false });
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('keyup', onKeyup);
});
onUnmounted(() => {
  window.removeEventListener('pointerdown', onPointerdown);
  window.removeEventListener('pointerup', onPointerup);
  window.removeEventListener('touchmove', onTouchmove);
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('keyup', onKeyup);
});
</script>
