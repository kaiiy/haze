<template>
  <div class="sp-caution1000">
    <p>より広いウィンドウ幅での表示をお願いします。</p>
  </div>
  <img v-for="a in v.arrows" v-show="a.visible" :key="a.id" :id="a.id" :src="a.src" class="img-arrow"
    :style="{ ...a.style, transform: `rotate(${a.angle}deg)` }" />
  <template v-if="v.walking !== undefined">
    <div class="changeWB buttonWB" @click="toggle(false)"></div>
    <div v-show="!v.walking" class="changeW buttonWB" @click="toggle(true)"></div>
  </template>
  <div v-for="(b, i) in v.boxes" :key="i" :id="b.id" :class="b.id ? 'box2' : 'box'"
    :style="{ backgroundColor: b.bg, borderWidth: b.borders.map((px) => `${px}px`).join(' ') }">{{ b.text }}</div>
  <div v-if="v.typed !== undefined" class="wrap">
    <template v-for="n in 6" :key="n"><span :id="`span-${n}`" :style="{ opacity: n <= v.typed ? 1 : 0 }">＊</span>{{ ' ' }}</template>
  </div>
  <router-link to="/"><img src="../img/menu.png" alt="" class="menu-img" /></router-link>
  <div v-if="v.cleared" class="displayClear" style="display: block">
    <img v-if="v.allclear" src="../img/allclear.png" alt="" id="allclear" />
    <img v-else src="../img/clear.svg" alt="" />
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
import type { Stage } from '../js/board';

const props = defineProps<{ create: () => Stage }>();
const stage = props.create();
const v = stage.view;

const onKey = (e: KeyboardEvent) => {
  if (!v.cleared) stage.key(e);
};
const toggle = (walking: boolean) => {
  if (!v.cleared) stage.toggle?.(walking);
};
onMounted(() => window.addEventListener('keyup', onKey));
onUnmounted(() => window.removeEventListener('keyup', onKey));
</script>
