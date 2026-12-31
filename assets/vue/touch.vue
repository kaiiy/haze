<template>
  <!-- mousedown.prevent: フォーカスが移ると、外付けキーボードの Enter でボタンも押されてしまう -->
  <div class="touch-controls" @mousedown.prevent>
    <div class="touch-pad">
      <button type="button" class="touch-key touch-abc" :aria-expanded="open" aria-controls="touch-letters"
        :aria-label="open ? '文字キーを閉じる' : '文字キーを開く'" @click="toggleLetters">ABC</button>
      <button v-for="a in arrows" :key="a.key" type="button" :class="`touch-key touch-${a.area}`" :aria-label="a.name"
        @click="emit('press', a.key)">
        <svg viewBox="0 0 24 24" aria-hidden="true" :style="{ transform: `rotate(${a.angle}deg)` }">
          <path d="M12 19V5M6 11l6-6 6 6" />
        </svg>
      </button>
      <button type="button" class="touch-key touch-enter" @click="emit('press', 'Enter')">Enter</button>
    </div>
    <div v-show="open" id="touch-letters" class="touch-letters">
      <div v-for="row in letterRows" :key="row" class="touch-row">
        <button v-for="letter in row" :key="letter" type="button" class="touch-key" @click="emit('press', letter.toLowerCase())">{{
          letter }}</button>
        <button v-if="row === 'ZXCVBNM'" type="button" class="touch-key touch-backspace" aria-label="1文字消す"
          @click="emit('press', 'Backspace')">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 5h11v14H9l-6-7zM12 9.5l5 5M17 9.5l-5 5" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// スマホ・タブレット用の画面上の操作ボタン。
// 表示するキーから解き方が推測されないよう、全ステージで同じボタンを出す。
import { onUnmounted, ref } from 'vue';

const emit = defineEmits<{ press: [key: string] }>();

const letterRows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const arrows = [
  { key: 'ArrowUp', area: 'up', name: '上', angle: 0 },
  { key: 'ArrowLeft', area: 'left', name: '左', angle: -90 },
  { key: 'ArrowDown', area: 'down', name: '下', angle: 180 },
  { key: 'ArrowRight', area: 'right', name: '右', angle: 90 },
];

// 文字キーを開くと盤面の領域が狭くなる。寸法は _mobile.scss が :root のクラスで切り替える
const open = ref(false);
const setOpen = (value: boolean) => {
  open.value = value;
  document.documentElement.classList.toggle('letters-open', value);
};
const toggleLetters = () => setOpen(!open.value);
onUnmounted(() => setOpen(false));
</script>
