import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { Currency } from '../../models/currency-exchange.model';
import { CurrencyExchangeService } from '../../services/currency-exchange.service';

@Component({
  selector: 'app-currency-converter',
  imports: [FormsModule, MatIconModule, MatInputModule, MatFormFieldModule, MatSelectModule],
  templateUrl: './currency-converter.html',
  styleUrl: './currency-converter.scss',
})
export class CurrencyConverter {
  currencies: Currency[] = [];
  exchangeRate = 0;
  fromCurrency: Currency | undefined;
  fromCurrencyValue = 1;
  toCurrency: Currency | undefined;
  toCurrencyValue = 0;

  currencyChanged: 'from' | 'to' | '' = '';
  isLoading = false;

  constructor(private service: CurrencyExchangeService) {
    this.service.getCurrencies().subscribe((currencies) => {
      this.currencies = currencies;
    });
  }

  onFromCurrencyChange(): void {
    this.onCurrencyChange('from');
  }

  onFromCurrencyValueChange(): void {
    this.toCurrencyValue = this.fromCurrencyValue * this.exchangeRate;
    // this.toCurrencyValue = Number((this.fromCurrencyValue * this.exchangeRate).toFixed(2));
    document.getElementById('fromInput')?.focus();
  }

  onToCurrencyChange(): void {
    this.onCurrencyChange('to');
  }

  onToCurrencyValueChange(): void {
    this.fromCurrencyValue = this.toCurrencyValue / this.exchangeRate;
    // this.fromCurrencyValue = Number((this.toCurrencyValue / this.exchangeRate).toFixed(2));
    document.getElementById('toInput')?.focus();
  }

  private onCurrencyChange(currencyChanged: 'from' | 'to') {
    if (this.fromCurrency && this.toCurrency) {
      this.isLoading = true;
      this.service
        .convert(this.fromCurrency.short_code, this.toCurrency.short_code, 1)
        .subscribe((newExchangeRate) => {
          this.exchangeRate = newExchangeRate.value;
          switch (currencyChanged) {
            case 'from':
              if (this.fromCurrencyValue !== 0) {
                this.onFromCurrencyValueChange();
              } else if (this.toCurrencyValue !== 0) {
                this.onToCurrencyValueChange();
              }
              break;
            case 'to':
              if (this.toCurrencyValue !== 0) {
                this.onToCurrencyValueChange();
              } else if (this.fromCurrencyValue !== 0) {
                this.onFromCurrencyValueChange();
              }
              break;
          }
          this.isLoading = false;
        });
    }
  }
}
