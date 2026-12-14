<template>
  <UApp :toaster="{ position: 'bottom-right', duration: 3000 }">
    <NuxtPage />
  </UApp>
</template>

<script setup lang="ts">
useHead({
  link: [
    { rel: 'describedby', href: '/llms.txt' },
  ],
})
</script>
