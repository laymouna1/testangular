import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { AddResAymen } from './add-res-aymen/add-res-aymen';
import { DetailsResaymen } from './details-resaymen/details-resaymen';
import { ListresAymen } from './listres-aymen/listres-aymen';
import { Updateresaymen } from './updateresaymen/updateresaymen';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { ReactiveFormsModule } from '@angular/forms';
@NgModule({
  declarations: [
    App,
    Home,
    AddResAymen,
    DetailsResaymen,
    ListresAymen,
    Updateresaymen
  ],
  imports: [
    BrowserModule,
    FormsModule,
    AppRoutingModule,
    ReactiveFormsModule
  ],
  providers: [provideHttpClient()
    ,provideClientHydration()],
  bootstrap: [App]
})
export class AppModule { }
