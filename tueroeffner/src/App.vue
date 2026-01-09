<script setup lang="ts">
import {RouterLink, RouterView} from 'vue-router'
</script>

<template>

  <v-app>
    <v-locale-provider locale="de">
      <v-toolbar color="primary" elevation="4" height="80">
        <img class="pl-8" src="/data/fotos/logo.png" alt="" style="height: 80px; margin-right: 20px"/>
        <hr class="h-75"/>
        <v-toolbar-title style="cursor: default; user-select: none">TÜRÖFFNER</v-toolbar-title>

        <v-toolbar-items class="hidden-md-and-down">
          <v-btn to="/" prepend-icon="mdi-home">STARTSEITE</v-btn>
          <v-btn to="/kommunikation" prepend-icon="mdi-human-greeting-proximity">KOMMUNIKATION</v-btn>
          <v-menu>
            <template v-slot:activator="{ props }">
              <v-btn text="ANGEBOTE" prepend-icon="mdi-tag" append-icon="mdi-arrow-down" v-bind="props"></v-btn>
            </template>
            <v-list>
              <v-list-item title="KONFLIKTE LÖSEN" to="/konflikte-loesen" prepend-icon="mdi-alert-circle-check"/>
              <v-list-item title="CYS" to="/cys" prepend-icon="mdi-shield-search"/>
              <v-list-item title="COACHING" to="/coaching" prepend-icon="mdi-chat"/>
            </v-list>
          </v-menu>
          <v-btn to="/kontakt" prepend-icon="mdi-email-newsletter">KONTAKT</v-btn>
          <v-btn to="/ueber-mich" prepend-icon="mdi-account">ÜBER MICH / REFERENZEN</v-btn>
        </v-toolbar-items>

        <v-menu class="hidden-lg-and-up" :close-on-content-click="false">
          <template v-slot:activator="{ props }">
            <v-btn class="hidden-lg-and-up" icon="mdi-menu" v-bind="props"></v-btn>
          </template>
          <v-list open-strategy="single">
            <v-list-item title="STARTSEITE" to="/" prepend-icon="mdi-home"/>
            <v-list-item title="KOMMUNIKATION" to="/kommunikation" prepend-icon="mdi-human-greeting-proximity"/>
            <v-list-group value="ANGEBOTE">
              <template v-slot:activator="{ props }">
                <v-list-item
                  v-bind="props"
                  title="ANGEBOTE"
                  prepend-icon="mdi-tag"
                ></v-list-item>
              </template>
              <v-list-item title="KONFLIKTE LÖSEN" to="/konflikte-loesen" prepend-icon="mdi-alert-circle-check"/>
              <v-list-item title="CYS" to="/cys" prepend-icon="mdi-shield-search"/>
              <v-list-item title="COACHING" to="/coaching" prepend-icon="mdi-chat"/>
            </v-list-group>
            <v-list-item title="KONTAKT" to="/kontakt" prepend-icon="mdi-email-newsletter"/>
            <v-list-item title="ÜBER MICH / REFERENZEN" to="/ueber-mich" prepend-icon="mdi-account"/>
          </v-list>
        </v-menu>

      </v-toolbar>

      <div>
        <div class="ma-8">
          <RouterView/>
        </div>
      </div>

      <v-footer color="primary" class="bg-something text-center d-flex flex-column">
        <div>
          <v-tooltip text="E-Mail" location="top">
            <template v-slot:activator="{ props }">
              <v-btn v-bind="props" icon="mdi-email" class="mx-4" variant="text" href="mailto:roland.hafner@tueroeffner.at"></v-btn>
            </template>
          </v-tooltip>
        </div>

        <div class="pt-0">
          <RouterLink to="/datenschutz" style="color: white;">Datenschutz und Impressum</RouterLink>
        </div>

        <v-divider></v-divider>
        <div>
          {{ new Date().getFullYear() }} | <strong>tueroeffner.at</strong>
        </div>
      </v-footer>
    </v-locale-provider>
  </v-app>

</template>

<style scoped>
</style>
