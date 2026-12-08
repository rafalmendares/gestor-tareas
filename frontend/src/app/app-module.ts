import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { StoreModule } from '@ngrx/store';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';

import { LoginComponent } from './components/login/login';
import { TareasComponent } from './components/tareas/tareas';

import { tareasReducer } from './store/tareas.reducer';

import { APP_CONFIG } from './core/app-config';
import { NOTIFICADOR, NotificadorConsola } from './core/notificador';
import { RegistroBase, RegistroServicio } from './core/registro.service';

@NgModule({
  declarations: [
    App,
    LoginComponent,
    TareasComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
    StoreModule.forRoot({
      tareas: tareasReducer
    })
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),

    {
      provide: APP_CONFIG,
      useValue: {
        apiUrl: 'http://localhost:3000/api',
        appName: 'Gestor de tareas'
      }
    },

    {
      provide: NOTIFICADOR,
      useClass: NotificadorConsola
    },

    {
      provide: RegistroServicio,
      useClass: RegistroServicio
    },

    {
      provide: RegistroBase,
      useExisting: RegistroServicio
    }
  ],
  bootstrap: [App]
})
export class AppModule { }