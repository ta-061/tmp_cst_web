// path: src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/store/auth';

const router = createRouter({
  history: createWebHistory('/admin/'), // Requirement: base '/admin/'
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/pages/login/LoginPage.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/callback',
      name: 'Callback',
      component: () => import('@/pages/login/CallbackPage.vue'),
      meta: { requiresAuth: false },
    },
    {
      path: '/',
      component: () => import('@/components/AppShell.vue'),
      meta: { requiresAuth: true },
      children: [
        {
          path: 'dashboard',
          name: 'Dashboard',
          component: () => import('@/pages/DashboardPage.vue'),
        },
        {
          path: 'articles',
          name: 'Articles',
          component: () => import('@/pages/articles/ArticlesPage.vue'),
        },
        {
          path: 'articles/new',
          name: 'ArticleNew',
          component: () => import('@/pages/articles/ArticleEditPage.vue'),
        },
        {
          path: 'articles/:id/edit',
          name: 'ArticleEdit',
          component: () => import('@/pages/articles/ArticleEditPage.vue'),
        },
        {
          path: 'deploys',
          name: 'Deploys',
          component: () => import('@/pages/deploys/DeploysPage.vue'),
        },
        {
          path: 'settings',
          name: 'Settings',
          component: () => import('@/pages/settings/SettingsPage.vue'),
          meta: { requiresRole: 'admin' } // Example of RBAC meta
        },
        // Error pages within the authenticated layout
        {
          path: 'errors/403',
          name: 'Error403',
          component: () => import('@/pages/errors/Error403.vue'),
        },
      ],
    },
    // Standalone error pages
    {
      path: '/errors/401',
      name: 'Error401',
      component: () => import('@/pages/errors/Error401.vue'),
    },
    {
      path: '/errors/500',
      name: 'Error500',
      component: () => import('@/pages/errors/Error500.vue'),
    },
    // Catch-all 404
    {
      path: '/:pathMatch(.*)*',
      name: 'Error404',
      component: () => import('@/pages/errors/Error404.vue'),
    },
  ],
});

/**
 * Navigation Guard
 * ----------------
 * This guard checks for authentication and authorization on each route.
 * - If a route requires authentication and the user is not logged in, it redirects to /login.
 * - If a route requires a specific role and the user does not have it, it redirects to /errors/403.
 * - The '/login' and '/callback' routes are excluded from the authentication check.
 */
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();
  const isAuthenticated = authStore.isAuthenticated;
  const userRole = authStore.user?.role;

  if (to.meta.requiresAuth && !isAuthenticated) {
    // Redirect to login if not authenticated
    next({ name: 'Login', query: { redirect: to.fullPath } });
  } else if (to.meta.requiresRole && to.meta.requiresRole !== userRole) {
    // Redirect to 403 if user lacks the required role
    // TODO(security): Log this authorization failure on the server.
    next({ name: 'Error403' });
  } else {
    // Allow navigation
    next();
  }
});

export default router;
