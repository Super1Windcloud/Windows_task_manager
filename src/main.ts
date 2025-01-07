import { createApp } from 'vue';
import App from './App.vue';
import '@fortawesome/fontawesome-free/css/all.css';
import '@imengyu/vue3-context-menu/lib/vue3-context-menu.css'
import ContextMenu from '@imengyu/vue3-context-menu' ;
import 'vue-virtual-scroller/dist/vue-virtual-scroller.css'
import  {createPinia} from "pinia";


const pinia= createPinia();
createApp(App).use(ContextMenu) .use(pinia) .mount('#app');


