const routes = [
  {
    path: '/',
    component: () => import('../layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'home', component: () => import('../pages/IndexPage.vue') },
      { path: 'students', name: 'students', component: () => import('../pages/StudentsPage.vue') },
      { path: 'students/:id', name: 'student', component: () => import('../pages/StudentPage.vue') },
      { path: 'about', name: 'about', component: () => import('../pages/AboutPage.vue') },
    ],
  },
  {
    path: '/:catchAll(.*)*',
    component: () => import('../pages/ErrorNotFound.vue'),
  },
]

export default routes
