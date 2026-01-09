<script setup lang="ts">

import {computed, onMounted, ref} from "vue";

let videos: any;
let zitate: any;
let texte: any;
const video_index = ref()
const zitat_index = ref()

const getVideoDescription = computed(() => {
  if (video_index.value == undefined)
    return ""
  if (videos == undefined)
    return ""
  return videos[video_index.value]?.description
})

const getTitle = computed(() => {
    return "WILLKOMMEN BEIM TÜRÖFFNER"
})

const getSubtitle = computed(() => {
  return "UNTERTITEL"
})

async function getData(url: string) {
  const response = await fetch(url);
  return response.json();
}

onMounted(async () => {
  texte = await getData("/data/json/home_text.json");
  videos = await getData("/data/json/home_videos.json");
  zitate = await getData("/data/json/home_zitate.json");
  video_index.value = (Math.random() * videos.length) | 0
  zitat_index.value = (Math.random() * zitate.length) | 0
})

</script>

<template>
  <div style="min-height: 75vh; display: flex; align-items: center; flex-direction: column;">

    <v-container style="display: flex; justify-content: center; justify-items: center; margin-top: auto; margin-bottom: auto;">
      <v-row style="display: flex;">
        <v-col sm="12" md="6">
          <div style="height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center;">
            <h1 style="font-size: xxx-large">{{getTitle}}</h1>
<!--            <h3>{{getSubtitle}}</h3>-->
          </div>
        </v-col>
        <v-col sm="12" md="6">
          <div style="height: 100%; display: flex; align-items: center; justify-content: center; flex-direction: column;">
            <p style="font-size: x-large">{{ getVideoDescription }}</p>
            <v-carousel style="height: 600px;" hide-delimiters v-model:model-value="video_index">
              <v-carousel-item style="height: 100%;" v-for="video in videos" :key="video.url">
                <video height="600px" width="1000px" ref="video" controls>
                  <source src="./../assets/test.mp4" type="video/mp4">
                </video>
              </v-carousel-item>
            </v-carousel>
          </div>
        </v-col>
      </v-row>
    </v-container>

    <!--
    <v-carousel-item style="height: 100%;" v-for="video in videos" :key="video.url">
                <iframe :src="video?.url + '&amp&rel=0;controls=0'"
                        title="YouTube Player"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerpolicy="strict-origin-when-cross-origin"
                        allowfullscreen
                        style="border: 0; margin: 0; padding: 0; width: 100%; height: 100%;"
                />
              </v-carousel-item>
    -->
    <video width="450" ref="video" controls>
      <source src="./../assets/test.mp4" type="video/mp4">
    </video>

    <p style="font-weight: bold; font-size: x-large; margin-top: 30px;">Das sagen meine Kunden:</p>
    <v-container style="width: 100%; height: 200px; display: flex; justify-content: center; justify-items: center;">
      <v-carousel :show-arrows="false" hide-delimiter-background height="200px" cycle interval="15000" v-model:model-value="zitat_index">
        <v-carousel-item style="height: 200px;" v-for="zitatblock in zitate">
          <div style="display: flex; flex-direction: row; justify-content: space-evenly;">
            <div v-for="zitat in zitatblock">
              <p style="font-style: italic; font-size: xx-large">"{{ zitat.zitat }}"</p>
              <p>- {{ zitat.author }}</p>
            </div>
          </div>
        </v-carousel-item>
      </v-carousel>

    </v-container>

  </div>
</template>

