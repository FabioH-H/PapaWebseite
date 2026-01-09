<script setup lang="ts">
import {marked} from "marked";
import {computed, onMounted, ref} from "vue";

const markdown = ref("")
const markdownToHtml = computed(() => {
  return marked.parse(markdown.value)
})


onMounted(async () => {
  fetch("/data/pages/datenschutz.md").then(res => res.text().then(text => {
    markdown.value = text
  }));
})
</script>

<template>
  <div v-html="markdownToHtml"></div>
</template>