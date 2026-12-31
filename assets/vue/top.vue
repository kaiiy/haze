<template>
  <!-- PC は2列で全部を見せる。スマホの縦向きは page に応じて一部だけを見せ、3ページに分ける -->
  <div class="main-container" :class="`page-${page}`">
    <div class="page-header">
      <router-link to="/" class="menu-link" aria-label="トップに戻る" />
      <div class="title">{{ page === 'about' ? '注意事項' : 'STAGE' }}</div>
    </div>
    <div class="main-left">
      <div class="title">HAZE</div>
      <div class="caution">
        <div class="caution-title">制作</div>
        <p>kaiiy</p>
      </div>
      <div class="caution">
        <div class="caution-title">問題提供</div>
        <p>STAGE 4-3: Suzu Takeda</p>
      </div>
      <div class="caution notes">
        <div class="caution-title">注意事項</div>
        <ul>
          <li>PC・スマホ・タブレットで遊べます。スマホ・タブレットでは、画面上のボタンかスワイプで操作します。</li>
          <li>各ステージはそれ単体で解くことができます。大謎のようなものはありません。「Clear!」と表示されたらステージクリアです。</li>
          <li>各ステージクリアごとに数字が手に入ります。それらの数字をすべて掛けた数字を「ALL CLEAR」で入力すると、クリア画像が手に入ります。</li>
          <li>ソースコードを見る必要はありません。</li>
          <li>基本的には数字の小さい順に解くことをオススメします。また、リトライする際は、ページをリロードしてください。</li>
        </ul>
      </div>
      <nav class="top-nav">
        <router-link to="/stages" class="link-button">ステージ選択</router-link>
        <router-link to="/about" class="link-button">注意事項</router-link>
      </nav>
    </div>
    <div class="main-right">
      <router-link v-for="id in STAGE_IDS" :key="id" :to="`/stages/${id}`">STAGE {{ id }}</router-link>
      <router-link to="/allclear">ALL CLEAR</router-link>
      <br />
      <router-link to="/hint">ヒントページ</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { STAGE_IDS } from '../js/order';

defineProps<{ page: 'top' | 'about' | 'stages' }>();
</script>
