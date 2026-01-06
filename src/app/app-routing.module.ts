import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { GaleriaComponent } from './pages/galeria/galeria.component';
import { NotasComponent } from './pages/notas/notas.component';
import { VideosComponent } from './pages/videos/videos.component';
import { ParrasComponent } from './pages/parras/parras.component';

const routes: Routes = [
    { path: '', component: HomeComponent },
    { path: 'galeria', component: GaleriaComponent },
    { path: 'notas', component: NotasComponent },
    {path:'videos',component:VideosComponent},
    {path:'parras',component:ParrasComponent},
    

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
