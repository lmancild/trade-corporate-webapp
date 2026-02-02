import { Component } from '@angular/core';
import { NgFor, NgClass, NgStyle } from '@angular/common';

@Component({
  selector: 'app-hero',
  imports: [NgFor, NgClass, NgStyle],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
slides = [
  {
    image: 'images/bg1.png',
    title: 'Plataforma para Agentes de Aduana conectada a SICEX',
    subtitle:
      'Gestiona y envía tus solicitudes a SICEX de forma digital, rápida y trazable desde un solo sistema.'
  },
  {
    image: 'images/bg2.png',
    title: 'Automatiza tus trámites de comercio exterior',
    subtitle:
      'Reduce errores, tiempos de gestión y centraliza todas tus operaciones documentales en una sola plataforma.'
  }
];


  current = 0;

  next() {
    this.current = (this.current + 1) % this.slides.length;
  }

  prev() {
    this.current = (this.current - 1 + this.slides.length) % this.slides.length;
  }
}
