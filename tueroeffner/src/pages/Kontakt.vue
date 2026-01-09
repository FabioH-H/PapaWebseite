<script setup lang="ts">

import {Email} from "@/smtp.js";
import {marked} from "marked";
import {computed, onMounted, ref} from "vue";
import {useRoute} from "vue-router";

const markdown = ref("")
const markdownToHtml = computed(() => {
  return marked.parse(markdown.value)
})


const formName = ref("")
const formSubject = ref("")
const formEmail = ref("")
const formMessage = ref("")
const formValid = ref(false)

const snackbarText = ref("")
const snackbarShow = ref(false)
const snackbarColor = ref("")

onMounted(async () => {
  fetch("/data/pages/kontakt.md").then(res => res.text().then(text => {
    markdown.value = text
  }));

  let urlOriginParam = useRoute().query.o;
  if (urlOriginParam) {
    formSubject.value = urlOriginParam.toString()
  } else {
    // let previousURL = router.options.history.state.back;
    // if (previousURL == "/kommunikation") {
    //   formSubject.value = "KOMMUNIKATION"
    // }
    // console.log(previousURL)
  }


})


const ruleNameRequired = (value: any) => {
  if (value) return true
  return "Name ist erforderlich"
}

const ruleSubjectRequired = (value: any) => {
  if (value) return true
  return "Betreff ist erforderlich"
}


const emailRules = [
  (value: any) => {
    if (value) return true
    return "Email-Adresse ist erforderlich"
  },
  (value: any) => {
    if (/.+@.+\..+/.test(value)) return true
    return "Email-Adresse ist ungültig"
  },
]

const ruleMessageRequired = (value: any) => {
  if (value) return true
  return "Sie müssen eine Nachricht eingeben"
}


function alert(text: string, color: string) {
  snackbarShow.value = true
  snackbarText.value = text
  snackbarColor.value = color
}

function replaceAll (s: string, search: string, replace: string) {
  return s.split(search).join(replace);
};

function sendEmail() {
  Email.send({
    Host: "smtp.elasticemail.com",
    Username: "roland.hafner@tueroeffner.at",
    Password: "0EBAC58FC803703DFEBB24B59581DC0A9B21",
    From: "roland.hafner@tueroeffner.at",
    To: "roland.hafner@tueroeffner.at",
    ReplyAddress: formEmail.value,
    Subject: formSubject.value,
    Body:
      "<strong>Kontakt-Email von " + formName.value + " [ " + formEmail.value + " ]</strong><br>" +
      "<hr/>" +
      "<p style='padding: 12px; border-left: 4px solid #d0d0d0; font-style: italic'>" +
      replaceAll(formMessage.value, "\n", "<br>") +
      "</p>",
  }).then(
    message => {
      if (message == "OK") {
        alert("Email wurde gesendet", "green")
        formValid.value = false
        // formName.value = ""
        // formSubject.value = ""
        // formEmail.value = ""
        // formMessage.value = ""
      } else {
        return Promise.reject(message);
      }
    }
  ).catch(
    error => {
      alert("Es ist ein unerwarteter Fehler aufgetreten", "red")
      console.error(error)
    }
  );
}

</script>

<template>
  <div style="min-height: 75vh">
    <div v-html="markdownToHtml"></div>

    <v-form v-model="formValid">
      <v-text-field
        bg-color="#E8E8E8"
        variant="solo"
        class="mb-3"
        v-model="formName"
        label="Name"
        :rules="[ruleNameRequired]"
      ></v-text-field>

      <v-text-field
        bg-color="#E8E8E8"
        variant="solo"
        class="mb-3"
        v-model="formSubject"
        label="Betreff"
        :rules="[ruleSubjectRequired]"
      ></v-text-field>

      <v-text-field
        bg-color="#E8E8E8"
        variant="solo"
        class="mb-3"
        v-model="formEmail"
        :rules="emailRules"
        label="Email-Adresse"
      ></v-text-field>

      <v-textarea
        bg-color="#E8E8E8"
        variant="solo"
        v-model="formMessage"
        :rules="[ruleMessageRequired]"
        label="Nachricht"
      ></v-textarea>

      <v-btn :disabled="!formValid" class="mt-2" style="" @click="sendEmail" block color="green">SENDEN</v-btn>

      <v-snackbar location="top" :color="snackbarColor" v-model="snackbarShow" :timeout="5000">
        {{ snackbarText }}
      </v-snackbar>

    </v-form>


    <!--    <v-btn @click="sendEmail">TEST-EMAIL</v-btn>-->
  </div>
</template>

<style scoped>
</style>