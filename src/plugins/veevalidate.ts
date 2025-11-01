// path: src/plugins/veevalidate.ts
import { defineRule, configure } from 'vee-validate';
import { required, email, min, max } from '@vee-validate/rules';
import { localize, setLocale } from '@vee-validate/i18n';
import ja from '@vee-validate/i18n/dist/locale/ja.json';
import type { App } from 'vue';

// Define the validation rules you'll be using in the app.
// This helps with tree-shaking.
defineRule('required', required);
defineRule('email', email);
defineRule('min', min);
defineRule('max', max);

// Configure VeeValidate with i18n for Japanese error messages.
configure({
  generateMessage: localize({
    ja,
  }),
});

// Set the default locale.
setLocale('ja');

// Create a simple plugin to make VeeValidate available globally, if needed.
// Although with composition API, components can import what they need directly.
// This file mainly serves as a central configuration point.
export const veeValidatePlugin = {
  install: (app: App) => {
    // Components from vee-validate like <Form />, <Field />, <ErrorMessage />
    // are typically imported directly into the components that use them.
    // This plugin structure is kept in case global configuration or
    // components are needed in the future.
  },
};
