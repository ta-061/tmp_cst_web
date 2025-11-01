// path: src/main.ts
import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import router from './router';
import { createVuetify } from 'vuetify';
import { veeValidatePlugin } from './plugins/veevalidate';

// Import global styles
import './styles/theme.css';
import 'vuetify/styles'; // Vuetify base styles

// Setup MSW for mocking API calls in development
async function enableMocking() {
  // TODO(development): This block should be removed for production builds
  // using a conditional import or build flag.
  if (import.meta.env.DEV) {
    const { worker } = await import('./mocks/browser');
    return worker.start({
      onUnhandledRequest: 'bypass',
    });
  }
}

const app = createApp(App);

// Vuetify setup (theme will be managed in App.vue)
const vuetify = createVuetify({
  ssr: false, // Assuming a CSR application
});

app.use(createPinia());
app.use(router);
app.use(vuetify);
app.use(veeValidatePlugin);

enableMocking().then(() => {
  app.mount('#app');
});

// A simple app.d.ts to declare global types would be useful
// Let's create it next.
