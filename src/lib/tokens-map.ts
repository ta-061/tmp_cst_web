// path: src/lib/tokens-map.ts
import { GlobalThemeOverrides } from 'naive-ui';
import type { ThemeDefinition } from 'vuetify';

// This utility function retrieves CSS custom property values from the root element.
// It's a helper to read our design tokens from tokens.css.
const getTokenValue = (token: string): string => {
  if (typeof window === 'undefined') {
    // Return a default or handle SSR case appropriately
    return '#000000';
  }
  return getComputedStyle(document.documentElement).getPropertyValue(token).trim();
};

/**
 * Generates the themeOverrides object for Naive UI.
 * This function maps the CSS variables from `tokens.css` to Naive UI's
 * specific theme configuration variables, ensuring visual consistency.
 *
 * @param theme - 'light' | 'dark'
 * @returns A GlobalThemeOverrides object for Naive UI.
 */
export const generateNaiveThemeOverrides = (theme: 'light' | 'dark'): GlobalThemeOverrides => {
  // The tokens are already applied via CSS, but Naive UI needs this explicit override
  // for components that are teleported or managed outside the main DOM flow.
  const isDark = theme === 'dark';

  return {
    common: {
      primaryColor: getTokenValue('--color-primary'),
      primaryColorHover: getTokenValue('--color-primary-hover'),
      primaryColorPressed: getTokenValue('--color-primary-active'),
      primaryColorSuppl: getTokenValue('--color-primary-hover'),

      infoColor: getTokenValue('--color-info'),
      successColor: getTokenValue('--color-success'),
      warningColor: getTokenValue('--color-warning'),
      errorColor: getTokenValue('--color-danger'),

      textColorBase: getTokenValue('--color-text-primary'),
      textColor1: getTokenValue('--color-text-primary'),
      textColor2: getTokenValue('--color-text-secondary'),
      textColor3: getTokenValue('--color-text-placeholder'),

      bodyColor: getTokenValue('--color-background-page'),
      cardColor: getTokenValue('--color-background-component'),
      modalColor: getTokenValue('--color-background-component'),
      popoverColor: getTokenValue('--color-background-component'),

      borderColor: getTokenValue('--color-border'),

      borderRadius: getTokenValue('--radius-md'),
      borderRadiusSmall: getTokenValue('--radius-sm'),

      fontFamily: getTokenValue('--font-family-sans'),
      fontSize: getTokenValue('--font-size-base'),
    },
    // Example of component-specific overrides
    Button: {
      borderRadiusLarge: getTokenValue('--radius-lg'),
      borderRadiusMedium: getTokenValue('--radius-md'),
      borderRadiusSmall: getTokenValue('--radius-sm'),
      // Make button text color always correct, especially for primary button
      textColorPrimary: isDark ? '#FFFFFF' : getTokenValue('--color-primary-text'),
      textColorHoverPrimary: isDark ? '#FFFFFF' : getTokenValue('--color-primary-text'),
      textColorPressedPrimary: isDark ? '#FFFFFF' : getTokenValue('--color-primary-text'),
      textColorFocusPrimary: isDark ? '#FFFFFF' : getTokenValue('--color-primary-text'),
    },
    DataTable: {
      thColor: isDark ? '#1A2736' : '#F5F7FA', // Custom header color
      tdColorHover: getTokenValue('--color-background-component-hover'),
    },
  };
};

/**
 * Generates the theme definition for Vuetify.
 * This maps the CSS variables to Vuetify's theme structure, aligning its
 * components with the application's design system.
 *
 * @param theme - 'light' | 'dark'
 * @returns A Vuetify ThemeDefinition object.
 */
export const generateVuetifyTheme = (theme: 'light' | 'dark'): ThemeDefinition => {
  const isDark = theme === 'dark';
  return {
    dark: isDark,
    colors: {
      background: getTokenValue('--color-background-page'),
      surface: getTokenValue('--color-background-component'),
      primary: getTokenValue('--color-primary'),
      'primary-darken-1': getTokenValue('--color-primary-hover'),
      secondary: getTokenValue('--color-primary'), // Map as needed
      'secondary-darken-1': getTokenValue('--color-primary-hover'),
      error: getTokenValue('--color-danger'),
      info: getTokenValue('--color-info'),
      success: getTokenValue('--color-success'),
      warning: getTokenValue('--color-warning'),
    },
    variables: {
      'border-color': getTokenValue('--color-border'),
      'border-opacity': 1,

      // Font sizes (note: Vuetify is less flexible here, mapping to what's possible)
      'font-size-root': '16px',

      // Radii
      'rounded-sm': getTokenValue('--radius-sm'),
      'rounded-md': getTokenValue('--radius-md'),
      'rounded-lg': getTokenValue('--radius-lg'),
    }
  }
};
