import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CurrencyConverter } from './components/currency-converter/currency-converter';

@Component({
  selector: 'app-root',
  imports: [CurrencyConverter, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
