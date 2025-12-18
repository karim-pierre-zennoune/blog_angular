import { Routes } from '@angular/router';
import { Layout } from './components/layout/layout';
import { Home } from './components/home/home';
import { ArticleList } from './components/article-list/article-list';


export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      {
        path: '',
        component: Home,
      },
      {
        path: 'list',
        component: ArticleList,
      },
    ],
  },
];