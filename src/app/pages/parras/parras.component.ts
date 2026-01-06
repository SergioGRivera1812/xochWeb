import { Component } from '@angular/core';

@Component({
  selector: 'app-parras',
  templateUrl: './parras.component.html',
  styleUrl: './parras.component.scss'
})
export class ParrasComponent {
  isPartyUnlocked = false;
  secretAnswer = '';
  correctAnswer = '1910';
  showError = false;
  showFamilyModal = false;
  checkSecret() {
  if (this.secretAnswer.trim() === this.correctAnswer) {
    this.isPartyUnlocked = true;
    this.showError = false; 
  } else {
    this.showError = true;
    this.secretAnswer = '';
    setTimeout(() => { this.showError = false; }, 3000);
  }
}
toggleFamilyModal(state: boolean) {
  this.showFamilyModal = state;
  
  // Opcional: Pausar el video si se cierra el modal
  if (!state) {
    const video = document.getElementById('familyVideo') as HTMLVideoElement;
    if (video) video.pause();
  }
}

  contenidoSecreto = [
    { url: 'pedaParras1.mp4', titulo: 'Hablando ingles alv',tipo: 'video' },
    { url: 'pedaParras2.mp4', titulo: 'Y nos dimos besoooooos',tipo: 'video' },
    { url: 'pedaParras3.mp4', titulo: ' Y COMO DICEEEEEEE',tipo: 'video' },
    { url: 'pedaParras4.mp4', titulo: 'Me toca el Pi pi ',tipo: 'video' },
    { url: 'pedaParras5.mp4', titulo: 'Jenny Lovers',tipo: 'video' },
    { url: 'chino.mp4', titulo: 'Mimido',tipo: 'video' },
    { url: 'pedoP.JPG', titulo: 'Alocate nena',tipo: 'foto' },
    { url: 'pedoP2.JPG', titulo: 'ea ea ea',tipo: 'foto' },
  ];

  fotosParras = [
    { url: 'vP1.jpg', titulo: 'Llegando ah Parras' },
    { url: 'vP2.jpg', titulo: 'Observando historia' },
    { url: 'vP3.jpg', titulo: 'Tablones al Santo Madero' },
    { url: 'vP4.jpg', titulo: 'Mas tablones al Santo Madero' },
    { url: 'vP5.jpg', titulo: 'Mas tablones al Santo Madero' },
    { url: 'vP6.jpg', titulo: 'Historia del santo Madero' },
    { url: 'vP7.jpg', titulo: 'Francisco Madero Hernandez con Tomás Alba Edison' },
    { url: 'vP8.jpg', titulo: 'Con el monkey de parras' },
    { url: 'vP9.jpg', titulo: 'Separados al nacer' },
    { url: 'vP10.jpg', titulo: 'Peda al oleo' },
    { url: 'vP11.jpg', titulo: 'Cuadros al oleo' },
    { url: 'vP12.jpg', titulo: 'Cuadros al oleo' },
    { url: 'vP13.jpg', titulo: 'Paseando por parras' },
    { url: 'vP14.jpg', titulo: 'Paseando por parras' },
    { url: 'vP15.jpg', titulo: 'Tomando sombra en una banquita' },
    { url: 'vP16.jpg', titulo: 'En la plaza del beso' },
    { url: 'vP17.jpg', titulo: 'Plaza del reloj' },
    { url: 'vP18.jpg', titulo: 'Plaza del reloj' },
    { url: 'vP19.jpg', titulo: 'Plaza del reloj' },
    { url: 'vP20.jpg', titulo: 'Creo que este pantalón me queda al chingazo' },
    { url: 'vP21.jpg', titulo: 'Sorprendida por el pantalon talla 100' },
    { url: 'vP22.jpg', titulo: 'La campana tienda de mezclilla' },
    { url: 'vP23.jpg', titulo: 'El mesón de Don Evaristo ' },
    { url: 'vP24.jpg', titulo: 'Sonriendo como siempre' },
    { url: 'vP25.jpg', titulo: 'Yo tambien sonriendo' },
    { url: 'vP26.jpg', titulo: 'Esperando la comida en el mesón' },
    { url: 'vP27.jpg', titulo: 'Festejando mi cumpleaños en parritas' },
    { url: 'vP28.jpg', titulo: 'Escuela normal de parras' },
    { url: 'vP29.jpg', titulo: 'Los pollos hermanos de parras' },
  ];
}