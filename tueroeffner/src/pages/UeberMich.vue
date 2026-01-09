<script setup lang="ts">
import {marked} from "marked";
import {computed, onMounted, ref} from "vue";

const markdownUeberMich = ref("")
const markdownReferenzen = ref("")

const htmlUeberMich = computed(() => {
  return marked.parse(markdownUeberMich.value)
})
const htmlReferenzen = computed(() => {
  return marked.parse(markdownReferenzen.value)
})

onMounted(async () => {
  fetch("/data/pages/ueber_mich.md").then(res => res.text().then(text => {
    markdownUeberMich.value = text
  }));

  fetch("/data/pages/referenzen.md").then(res => res.text().then(text => {
    markdownReferenzen.value = text
  }));
})

</script>

<template>
  <v-container>
    <v-row>
      <v-col sm="12" md="6">
        <div class="ma-2 pa-2">
          <div v-html="htmlUeberMich"></div>
        </div>
      </v-col>

      <v-col sm="12" md="6">
        <div class="ma-2 pa-2">
          <div v-html="htmlReferenzen"></div>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>
