<template>
  <div style="min-height: 100vh; display: flex; flex-direction: column;">
    <HeaderJZRC />
    <div style="flex: 1; min-height: 0;">
      <slot />
    </div>
    <FooterJZRC />
  </div>
</template>

<script setup lang="ts">
import HeaderJZRC from './HeaderJZRC.vue';
import FooterJZRC from './FooterJZRC.vue';
</script>