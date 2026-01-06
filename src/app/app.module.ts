import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { HomeComponent } from './pages/home/home.component';

import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { GaleriaComponent } from './pages/galeria/galeria.component';
import { NotasComponent } from './pages/notas/notas.component';
import { VideosComponent } from './pages/videos/videos.component';
import { ParrasComponent } from './pages/parras/parras.component';
import { FormsModule } from '@angular/forms';


const MATERIAL = [
  MatToolbarModule,
  MatCardModule,
  MatButtonModule,
  MatIconModule
];


@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    GaleriaComponent,
    NotasComponent,
    VideosComponent,
    ParrasComponent

  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    ...MATERIAL
  ],
  providers: [
    provideClientHydration(),
    provideAnimationsAsync()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
