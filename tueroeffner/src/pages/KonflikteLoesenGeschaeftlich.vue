<script setup lang="ts">
import {marked} from "marked";
import {computed, onMounted, ref} from "vue";

const markdown = ref("")
const markdownToHtml = computed(() => {
  return marked.parse(markdown.value)
})

onMounted(async () => {
  fetch("/data/pages/konflikte_loesen_geschaeftlich.md").then(res => res.text().then(text => {
    markdown.value = text
  }));
})
</script>

<template>
  <div style="min-height: 75vh">
    <div v-html="markdownToHtml"></div>
  </div>
</template>

<style scoped>

</style>