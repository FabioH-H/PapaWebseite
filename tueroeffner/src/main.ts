import '@mdi/font/css/materialdesignicons.css' // Ensure you are using css-loader
import App from './App.vue'
import router from './router'
import {aliases, mdi} from 'vuetify/iconsets/mdi'
import {createApp} from 'vue'

// Dynamic import of css-style file
fetch("/data/style.css").then(res => res.text().then(text => {
    var head = document.getElementsByTagName('head')[0];
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.type = 'text/css';
    link.href = '/data/style.css';
    link.media = 'all';
    head.appendChild(link);
}));


// Vuetify
import 'vuetify/styles'
import {createVuetify} from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import {de} from "vuetify/locale";

const vuetify = createVuetify({
    components,
    directives,
    theme: {
        defaultTheme: "myTheme",
        themes: {
            myTheme: {
                colors: {
                    primary: '#1C425D',
                    background: '#BBC7CF',
                },
            }
        }
    },
    icons: {
        defaultSet: 'mdi',
        aliases,
        sets: {
            mdi,
        },
    },
    locale: {
        locale: 'de',
        fallback: 'de',
        messages: { de },
    },
})

// App
const app = createApp(App);
app.use(router);
app.use(vuetify);


app.mount('#app')
