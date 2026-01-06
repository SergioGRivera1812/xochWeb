import { Component } from '@angular/core';

interface Video {
  id: number;
  titulo: string;
  url: string;
  fecha: string;
}
@Component({
  selector: 'app-videos',
  templateUrl: './videos.component.html',
  styleUrl: './videos.component.scss'
})
export class VideosComponent {
videos: Video[] = [
    { id: 1, titulo: 'Mi saludo de mi patrona', url: 'aimp3.mp4', fecha: '18 Dic 2024' },
    { id: 2, titulo: 'Besitos', url: 'besosgift.mp4', fecha: '2024' },
    { id: 3, titulo: 'Sacando los prohibidos', url: 'baile.mp4', fecha: '2024' },
    { id: 4, titulo: 'Directo a la iglesia', url: 'nosvamosAcasar.mp4', fecha: '2024' },
    { id: 5, titulo: 'Nuestra segunda salida en la alameda', url: 'chueck.mp4', fecha: '2023' },
    { id: 6, titulo: 'Como siempre sacando los prohibidos', url: 'fiesta.mp4', fecha: '2024' },
    { id: 7, titulo: 'Jugando My princess vampire', url: 'juegos.mp4', fecha: '2023' },
    { id: 8, titulo: 'Cuando te comiste unas mandarinas', url: 'mandarinas.mp4', fecha: '2023' },
    { id: 9, titulo: 'uuuuuy pinche peloooon', url: 'pelon.mp4', fecha: '2023' },
    { id: 10, titulo: 'En delgados presumiendo nuestro plan dental', url: 'planDental.mp4', fecha: '2023' },
    { id: 11, titulo: 'Somos unos puercos', url: 'eructos.mp4', fecha: '2023' },
    { id: 12, titulo: 'Ositos coca cola', url: 'videoOsos.mp4', fecha: '2025' },
    { id: 13, titulo: 'Belica', url: 'belica.mp4', fecha: '2024' },
    // Agrega los que quieras aquí
  ];
}
