<script setup lang="ts">

import router from "@/router";

function routerPush(nav: string) {
  router.push("/" + nav)
}

</script>

<template>
  <div style="min-height: 75vh; display: flex; align-items: center; flex-direction: column;">
    <h1 class="text-center pt-12">Konflikte Lösen</h1>

    <v-container style="display: flex; justify-content: center; justify-items: center; margin-top: auto; margin-bottom: auto;">
      <v-row style="display: flex;">
        <v-col sm="12" md="6">
          <div style="height: 100%; display: flex; align-items: center; justify-content: center;">
            <div class="mycard" @click="routerPush('konflikte-geschaeftlich-loesen')">
              <v-icon icon="mdi-briefcase" size="150"></v-icon>
              <p class="text-center">GESCHÄFTLICH</p>
            </div>
          </div>
        </v-col>

        <v-col sm="12" md="6">
          <div style="height: 100%; display: flex; align-items: center; justify-content: center;">
            <div class="mycard" @click="routerPush('konflikte-privat-loesen')">
              <v-icon icon="mdi-account" size="150"></v-icon>
              <p class="text-center">PRIVAT</p>
            </div>
          </div>

        </v-col>
      </v-row>
    </v-container>
  </div>

</template>

<style scoped>

.mycard {
  height: 180%;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  align-items: center;
  justify-content: center;
  transition: 0.3s;
  border-radius: 70px;
  min-height: 250px;
}

.mycard:hover {
  background-color: #1C425D;
  color: white;
  cursor: pointer;
}


@media (max-width: 960px) {
  .mycard {
    height: 80%;
    display: flex;
    flex-direction: column;
    flex-grow: 1;
    align-items: center;
    justify-content: center;
    transition: 0.3s;
    border-radius: 70px;
    min-height: 250px;
  }
}

h1 {
  font-size: 50px;
}

p {
  font-size: 2.2rem;
}

</style>