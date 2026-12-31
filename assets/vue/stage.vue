<template>
  <img v-for="a in v.arrows" v-show="a.visible" :key="a.id" :id="a.id" :src="a.src" class="img-arrow"
    :style="{ transform: `rotate(${a.angle}deg)` }" />
  <template v-if="v.walking !== undefined">
    <div class="changeWB buttonWB" @click="toggle(false)"></div>
    <div v-show="!v.walking" class="changeW buttonWB" @click="toggle(true)"></div>
  </template>
  <div v-for="(b, i) in v.boxes" :key="i" :id="b.id" :class="b.id ? 'box2' : 'box'"
    :style="{ backgroundColor: b.bg, borderWidth: b.borders.map((px) => `${px}px`).join(' ') }">{{ b.text }}</div>
  <div v-if="v.typed !== undefined" class="wrap">
    <template v-for="n in 6" :key="n"><span :id="`span-${n}`" :style="{ opacity: n <= v.typed ? 1 : 0 }">＊</span>{{ ' ' }}</template>
  </div>
  <!-- クリア画面の下に隠れたら、Tabキーの移動先から外す -->
  <router-link to="/" class="menu-link" aria-label="メニューに戻る" :tabindex="v.cleared ? -1 : undefined"></router-link>
  <div class="stage-name">{{ name }}</div>
  <touch-controls @press="press" />
  <div v-if="v.cleared" class="displayClear is-shown">
    <img v-if="v.allclear" src="../img/allclear.png" alt="" id="allclear" />
    <img v-else src="../img/clear.svg" alt="" />
    <p class="clear-message">{{ v.message }}</p>
    <div class="clear-links">
      <router-link v-if="next" class="link-button" :to="next.to">{{ next.label }}</router-link>
      <router-link class="link-button" to="/">メニューに戻る</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import type { Stage } from '../js/board';
import type { NextLink } from '../js/order';
import TouchControls from './touch.vue';

const props = defineProps<{ name: string; create: () => Stage; next?: NextLink }>();
const stage = props.create();
const v = stage.view;

const input = (e: KeyboardEvent) => {
  if (!v.cleared) stage.key(e);
};
const press = (key: string) => input(new KeyboardEvent('keyup', { key }));
const toggle = (walking: boolean) => {
  if (!v.cleared) stage.toggle?.(walking);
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
onMounted(() => {
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('keyup', onKeyup);
});
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('keyup', onKeyup);
});
</script>
