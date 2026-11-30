import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { Transacao, cor } from '../../models/transacao';

@Component({
  selector: 'app-lista',
  imports: [CurrencyPipe, DatePipe],
  templateUrl: './lista.html',
})
export class Lista {
  transacoes = input.required<Transacao[]>();
  remover = output<Transacao>();
  cor = cor;
}
