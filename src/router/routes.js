const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [{ path: '', component: () => import('pages/IndexPage.vue') },
                {path: 'listpage', component: () => import('pages/ListPage.vue'), name: 'listPage' },
                {path: 'detailpage', component: () => import('pages/DetailPage.vue'), name: 'detailPage' },
                {path: 'chartpage', component: () => import('pages/ChartPage.vue'), name: 'chartPage' }
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
