import { Component } from '@angular/core';

interface Nota {
  id: number;
  titulo: string;
  mensaje: string;
  abierta: boolean;
  color: string;
}

@Component({
  selector: 'app-notas',
  templateUrl: './notas.component.html',
  styleUrls: ['./notas.component.scss']
})
export class NotasComponent {
  notaActiva: any = null;
  notas: Nota[] = [
    {
      id: 1,
      titulo: 'La primera vez',
      mensaje: 'Aún recuerdo el primer día que te vi  no tenía idea de que ese momento cambiaría mi vida y que pasaria el resto de mi vida contigo.',
      abierta: false,
      color: '#ff4d4d'
    },
    {
      id: 2,
      titulo: 'Mi lugar favorito',
      mensaje: 'No importa dónde estemos, si estoy contigo, siempre me siento en casa.',
      abierta: false,
      color: '#ff85a1'
    },
    {
      id: 3,
      titulo: 'El detalle que amo',
      mensaje: 'Me encanta tu lunarsito bello tu sabes cual es bb.',
      abierta: false,
      color: '#f94144'
    },
    {
      id: 4,
      titulo: 'Mi mayor suerte',
      mensaje: 'A veces me pregunto qué hice tan bien para que la vida me premiara con una mujer como tú.',
      abierta: false,
      color: '#f9c74f'
    },
    {
      id: 5,
      titulo: 'Eres mi paz',
      mensaje: 'En los días más caóticos, pensar en ti es lo único que me devuelve la tranquilidad.',
      abierta: false,
      color: '#90be6d'
    },
    {
      id: 6,
      titulo: 'Eres invencible',
      mensaje: 'Sé que ahora las cosas parecen difíciles, pero recuerda que eres la persona más fuerte que conozco.',
      abierta: false,
      color: '#43aa8b'
    },
    {
      id: 7,
      titulo: 'Estoy contigo',
      mensaje: 'No importa el tamaño del problema, nunca vas a tener que resolverlo sola. Somos un equipo.',
      abierta: false,
      color: '#577590'
    },
    {
      id: 8,
      titulo: 'Tu mayor fan',
      mensaje: 'Si alguna vez dudas de ti misma, solo mírame a los ojos y ahí verás a alguien que te admira profundamente.',
      abierta: false,
      color: '#277da1'
    },
    {
      id: 9,
      titulo: 'Día gris',
      mensaje: 'Está bien no estar bien hoy. Tómate tu tiempo, yo estaré aquí para abrazarte cuando estés lista.',
      abierta: false,
      color: '#4d908e'
    },
    {
      id: 10,
      titulo: 'Orgullo',
      mensaje: 'Estoy tan orgulloso de todo lo que estás logrando. Sigue adelante, princesa.',
      abierta: false,
      color: '#f3722c'
    },
    {
      id: 11,
      titulo: 'El antojo',
      mensaje: 'Vale por una salida por tu cena favorita (yo invito y tú solo disfrutas).',
      abierta: false,
      color: '#f8961e'
    },
    {
      id: 12,
      titulo: 'Crimen y castigo',
      mensaje: 'Te quiero tanto que incluso te perdono que me robes las cobijas en la noche y te heches pedos.',
      abierta: false,
      color: '#f94144'
    },
    {
      id: 13,
      titulo: 'Alerta de amor',
      mensaje: 'Esta nota es solo para interrumpir lo que estés haciendo y recordarte que te amo.',
      abierta: false,
      color: '#f9844a'
    },
    {
      id: 14,
      titulo: 'Mi debilidad',
      mensaje: 'Tu única falta es no estar aquí conmigo en este preciso segundo.',
      abierta: false,
      color: '#90be6d'
    },
    {
      id: 15,
      titulo: 'Cupón especial',
      mensaje: 'Vale por un masaje de 20 minutos y todos los besos que me alcances a robar.',
      abierta: false,
      color: '#43aa8b'
    },
    {
      id: 16,
      titulo: 'Promesa',
      mensaje: 'Prometo que nunca te faltara nada mientras yo este contigo estaras bien.',
      abierta: false,
      color: '#4d908e'
    },
    {
      id: 17,
      titulo: 'Aventuras por venir',
      mensaje: 'Muero por todos los viajes y fotos que aún nos faltan por agregar a nuestra galería.',
      abierta: false,
      color: '#577590'
    },
    {
      id: 18,
      titulo: 'Envejecer',
      mensaje: 'Ya quiero vernos siendo unos viejitos berrinchudos pero igual de enamorados que hoy.',
      abierta: false,
      color: '#277da1'
    },
    {
      id: 19,
      titulo: 'Gracias',
      mensaje: 'Gracias por enseñarme lo que es el amor de verdad y por ser lo que eres.',
      abierta: false,
      color: '#ff85a1'
    },
    {
      id: 20,
      titulo: 'Nota final',
      mensaje: 'Si llegaste hasta aquí, solo quiero decirte que eres el amor de mi vida. Gracias por existir.',
      abierta: false,
      color: '#ff4d4d'
    }
  ];



  toggleNota(nota: any) {
    this.notaActiva = this.notaActiva === nota ? null : nota;
  }
}