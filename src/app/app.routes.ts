import { Routes } from '@angular/router';
import { AsyncDemo } from './pages/async-demo/async-demo';
import { CallApi } from './pages/call-api/call-api';
import { Postput } from './pages/postput/postput';
import { Upload } from './pages/upload/upload';
import { Edit } from './pages/edit/edit';

export const routes: Routes = [
    { path: '', component: AsyncDemo },
    { path: 'callapi', component: CallApi }, 
    { path: 'postput', component: Postput }, 
    { path: 'upload', component: Upload}, 
    { path: 'edit/:id', component: Edit }
];
