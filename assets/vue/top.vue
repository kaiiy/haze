<template>
  <div class="sp-caution">
    <p>
      こちらはスマートフォン・タブレットには対応しておりません。PCでご覧ください。
    </p>
  </div>
  <div class="main-container">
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
      <div class="caution">
        <div class="caution-title">注意事項</div>
        <ul>
          <li>PCでご覧ください。スマホ・タブレット非対応です。</li>
          <li>各ステージはそれ単体で解くことができます。大謎のようなものはありません。「Clear!」と表示されたらステージクリアです。</li>
          <li>各ステージクリアごとに数字が手に入ります。それらの数字をすべて掛けた数字を「ALL CLEAR」で入力すると、クリア画像が手に入ります。</li>
          <li>ソースコードを見る必要はありません。</li>
          <li>基本的には数字の小さい順に解くことをオススメします。また、リトライする際は、F5キーを押すなどしてページをリロードしてください。</li>
        </ul>
      </div>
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
</script>
