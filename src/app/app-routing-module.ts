import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { ListresAymen } from './listres-aymen/listres-aymen';
import { Updateresaymen } from './updateresaymen/updateresaymen';
import { DetailsResaymen } from './details-resaymen/details-resaymen';
import { AddResAymen } from './add-res-aymen/add-res-aymen';


const routes: Routes = [
{path:'',redirectTo:'home',pathMatch:'full'},
{ path: 'home', component: Home },
   { path: 'list', component: ListresAymen },
  { path: 'update/:id', component: Updateresaymen },
  { path: 'add', component: AddResAymen },
  { path: 'details/:id', component: DetailsResaymen },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
