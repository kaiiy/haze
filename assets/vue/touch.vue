<template>
  <div class="touch-controls">
    <div class="touch-move">
      <!-- mousedown.prevent: フォーカスが移ると、外付けキーボードの Enter でボタンも押されてしまう -->
      <button v-for="k in moves" :key="k.key" type="button" :class="`touch-key touch-key-${k.key.toLowerCase()}`"
        :aria-label="k.name" @mousedown.prevent @click="emit('press', k.key)">{{ k.label }}</button>
    </div>
    <div class="touch-letters">
      <div v-for="row in letterRows" :key="row" class="touch-row">
        <!-- 横向きでは5文字ずつに折り返す -->
        <div v-for="half in [row.slice(0, 5), row.slice(5)]" :key="half" class="touch-half">
          <button v-for="letter in half" :key="letter" type="button" class="touch-key" @mousedown.prevent
            @click="emit('press', letter.toLowerCase())">{{ letter }}</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// スマホ・タブレット用の画面上の操作ボタン。
// 表示するキーから解き方が推測されないよう、全ステージで同じボタンを出す。
const emit = defineEmits<{ press: [key: string] }>();

const letterRows = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];
const moves: { label: string; key: string; name?: string }[] = [
  { label: '↑', key: 'ArrowUp', name: '上' },
  { label: '←', key: 'ArrowLeft', name: '左' },
  { label: '↓', key: 'ArrowDown', name: '下' },
  { label: '→', key: 'ArrowRight', name: '右' },
  { label: 'Enter', key: 'Enter' },
  { label: '⌫', key: 'Backspace', name: '1文字消す' },
];
</script>
