export interface Currency {
  code: string;
  decimal_mark: string;
  id: number;
  name: string;
  precision: number;
  short_code: string;
  subunit: number;
  symbol: string;
  symbol_first: true;
  thousands_separator: string;
}

export interface ExchangeRate {
  amount: 1;
  date: string;
  from: string;
  timestamp: number;
  to: string;
  value: number;
}
