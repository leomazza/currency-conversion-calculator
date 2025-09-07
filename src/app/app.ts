import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CurrencyConverter } from './components/currency-converter/currency-converter';
import { Currency } from './models/currency-exchange.model';
import { CurrencyExchangeService } from './services/currency-exchange.service';

@Component({
  selector: 'app-root',
  imports: [CurrencyConverter, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
