import Page from '@/pages/Home.vue'
import {createRouter, createWebHistory} from 'vue-router'
import Datenschutz from "@/pages/Datenschutz.vue";
import Kontakt from "@/pages/Kontakt.vue";
import Kommunikation from "@/pages/Kommunikation.vue";
import KonflikteLoesen from "@/pages/KonflikteLoesen.vue";
import CYS from "@/pages/CYS.vue";
import UeberMich from "@/pages/UeberMich.vue";
import KonflikteLoesenPrivat from "@/pages/KonflikteLoesenPrivat.vue";
import KonflikteLoesenGeschaeftlich from "@/pages/KonflikteLoesenGeschaeftlich.vue";
import Coaching from "@/pages/Coaching.vue";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {path: '/', name: 'home', component: Page},
        {path: '/kommunikation', name: 'kommunikation', component: Kommunikation},
        {path: '/konflikte-loesen', name: 'konflikte-loesen', component: KonflikteLoesen},
        {path: '/konflikte-privat-loesen', name: 'konflikte-privat-loesen', component: KonflikteLoesenPrivat},
        {path: '/konflikte-geschaeftlich-loesen', name: 'konflikte-geschaeftlich-loesen', component: KonflikteLoesenGeschaeftlich},
        {path: '/cys', name: 'cys', component: CYS},
        {path: '/coaching', name: 'coaching', component: Coaching},
        {path: '/kontakt', name: 'kontakt', component: Kontakt},
        {path: '/datenschutz', name: 'datenschutz', component: Datenschutz},
        {path: '/ueber-mich', name: 'ueber-mich', component: UeberMich},
    ]
})

export default router
