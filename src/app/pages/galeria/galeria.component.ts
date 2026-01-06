import { Component, OnInit, Inject, PLATFORM_ID, OnDestroy } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

interface Foto {
  url: string;
  titulo: string;
  fecha?: string;
}

@Component({
  selector: 'app-galeria',
  templateUrl: './galeria.component.html',
  styleUrls: ['./galeria.component.scss'] 
})
export class GaleriaComponent implements OnInit, OnDestroy {
  private intervalId: any;
  loading = true;
  imagesLoaded = 0;

  fotosBanner: string[] = [
    'cantina.jpg',
    'aliens.jpg',
    'aliens2.jpg',
    'cholos.PNG',
    'claudia.jpg',
    'dormido.jpg',
    'dibujo.jpg',
    'borracha.jpg',
    'burbujas.jpg',
    'bebe.jpg',
  ];

  currentIndex: number = 0;

  misFotos: Foto[] = [
    { url: 'navidad2023.jpg', titulo: 'Nuestra primera Navidad', fecha: '24 de diciembre de 2023' },
    { url: 'navidad2024.jpg', titulo: 'Nuestra segunda Navidad', fecha: '24 de diciembre de 2024' },
    { url: 'navidad2025.jpg', titulo: 'Nuestra tercera Navidad', fecha: '24 de diciembre de 2025' },
    { url: 'osos.jpg', titulo: 'Con los poderosos osos de Coca cola', fecha: '2025' },
    { url: 'mar.jpg', titulo: 'Cuando me fui a Maza', fecha: '2023' },
    { url: 'guapos2.jpg', titulo: 'Cumple de renata', fecha: '2023' },
    { url: 'hidro.PNG', titulo: 'La hidrolavadora que nunca llego  😂', fecha: '2025' },
    { url: 'ikercasa.jpg', titulo: 'Quedandome ahuevo en la casa', fecha: '2024' },
    { url: 'mala.jpg', titulo: 'Me gusta mucho como te ves en esta foto', fecha: 'Nos espian de fondo 2025' },
    { url: 'mala2.jpg', titulo: 'Aqui tienes cara de la mala de hielo 😂', fecha: '2025' },
    { url: 'motel.jpg', titulo: 'De pinches cachondos  🔥🥵', fecha: '2024' },
    { url: 'otaku.jpg', titulo: 'La mas japonesa ', fecha: '2024' },
    { url: 'moshi.jpg', titulo: 'Los mas asiaticos ', fecha: '2025' },
    { url: 'nadadora.jpg', titulo: 'La mas deportista ', fecha: '2024' },
    { url: 'nasa.jpg', titulo: 'Mi chica de la NASA Te amo', fecha: '2024' },
    { url: 'navidadCasaD.jpg', titulo: 'Esta fue en nuestra segunda navidad en mi casa', fecha: '2024' },
    { url: 'xime.jpg', titulo: 'Xime', fecha: '2025' },
    { url: 'didix.jpeg', titulo: 'Didier (Maldito duende)', fecha: 'por alla del 2001' },
    { url: 'nena.jpg', titulo: 'Mi niña preciosa de bebe', fecha: 'Fecha desconocida' },
    { url: 'nuestrabb.png', titulo: 'Nuestra hija segun la IA', fecha: 'Dentro de 2 años' },
    { url: 'didi.jpg', titulo: 'Duende borracho captado en camara', fecha: 'Por alla del 2003' },
    { url: 'dino.jpg', titulo: 'Dino Mami', fecha: '2025' },
    { url: 'gay.jpg', titulo: 'Didier con pelo largo de mujers', fecha: '2024' },
    { url: 'fit.PNG', titulo: 'La mas fit, vegana ', fecha: '2025' },
    { url: 'paris.jpg', titulo: 'De nuestro viaje a Paris ', fecha: '2024' },
    { url: 'tarea.jpg', titulo: 'Simulando la tarea 😂 ', fecha: '2025' },
    { url: 'random.jpg', titulo: 'Todo bien ?', fecha: '2024' },
    { url: 'random2.jpg', titulo: 'Todo bien x2 ?', fecha: '2024' },
    { url: 'vaquera.jpg', titulo: 'Vaquera Sexy', fecha: '2024' },
    { url: 'vaquero.jpg', titulo: 'Buchones dignos de don crudelio', fecha: '2024' },
    { url: 'ximeChicle.jpg', titulo: 'Xime de chicle parte 1', fecha: '2024' },
    { url: 'yoryi.jpg', titulo: 'Hola yoryi , lindo bote', fecha: '2025' },
    { url: 'tirando barrio.jpg', titulo: 'Tirando barrio (NACOS)', fecha: '2024' },
    { url: 'tirandoBarra.jpg', titulo: 'Tirando barra', fecha: '2024' },
    { url: 'ximeChicle2.jpg', titulo: 'Xime de chicle parte 2 y final', fecha: '2024' },
    { url: 'pedoD.jpg', titulo: 'Antes de irnos a la chula', fecha: '2024' },
    { url: 'edi.jpg', titulo: 'La peda donde conoci a mi mejor amigo Edi ⛓️', fecha: '2024' },
    { url: 'fam1.jpg', titulo: 'Cuando me pusieron a hacer 15 kilos de carne', fecha: '2024' },
    { url: 'cumple1.jpg', titulo: 'Mi segundo cumple contigo 🎉', fecha: '18 de Diciembre de 2024' },
    { url: 'cumpl18.jpg', titulo: 'Fiesta otaku 🎉', fecha: '18 de Diciembre de 2024' },
    { url: 'cumpl182.jpg', titulo: 'Mi segunda familia', fecha: '18 de Diciembre de 2024' },
    { url: 'delgados.JPG', titulo: 'Delgados unas varas de nardo', fecha: ' 2023' },
    { url: 'compromiso.JPG', titulo: 'Nuestro compromiso', fecha: ' 29 de abril de 2024' },
    { url: 'chicleWuero.jpg', titulo: 'Chicle Wuero', fecha: ' 2024' },
    { url: 'anciano.jpg', titulo: '¿Me seguiras amando aun que me ponga asi ? ', fecha: ' Diciembre de  2060' },
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) { }

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = 'hidden';

      this.intervalId = setInterval(() => {
        this.nextSlide();
      }, 5000);
    }
  }

  ngOnDestroy() {
    if (isPlatformBrowser(this.platformId)) {
      if (this.intervalId) clearInterval(this.intervalId);
      document.body.style.overflow = 'auto';
    }
  }

  nextSlide() {
    this.currentIndex = (this.currentIndex + 1) % this.fotosBanner.length;
  }

  prevSlide() {
    this.currentIndex = (this.currentIndex - 1 + this.fotosBanner.length) % this.fotosBanner.length;
  }
  
  onImageLoad() {
    this.imagesLoaded++;
    if (this.imagesLoaded >= this.misFotos.length) {
      this.loading = false;
      if (isPlatformBrowser(this.platformId)) {
        document.body.style.overflow = 'auto';
      }
    }
  }
}