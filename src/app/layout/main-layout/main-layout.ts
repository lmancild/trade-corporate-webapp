import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from '../header/header';
import { CommonModule } from '@angular/common';
import { Hero } from '../hero/hero';
import { Stats } from '../stats/stats';
import { Features } from '../features/features';

@Component({
  selector: 'app-main-layout',
  imports: [CommonModule, Header, Hero, Stats, Features, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
})
export class MainLayout {

}
