import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Formulario } from './components/formulario/formulario';
import { Lista } from './components/lista/lista';
import { CATEGORIAS, Transacao } from './models/transacao';
import { TransacaoService } from './services/transacao.service';

@Component({
  selector: 'app-root',
  imports: [CurrencyPipe, Formulario, Lista],
  templateUrl: './app.html',
})
export class App implements OnInit {
  private api = inject(TransacaoService);

  transacoes = signal<Transacao[]>([]);
  filtro = signal('Todas');
  categorias = Object.keys(CATEGORIAS);

  // Lista que aparece na tela, de acordo com a categoria escolhida
  filtradas = computed(() =>
    this.filtro() === 'Todas'
      ? this.transacoes()
      : this.transacoes().filter((t) => t.categoria === this.filtro()),
  );

  // Saldo = entradas - saídas (de todas as movimentações)
  saldo = computed(() =>
    this.transacoes().reduce((total, t) => (t.tipo === 'receita' ? total + t.valor : total - t.valor), 0),
  );

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.api.listar().subscribe((lista) => this.transacoes.set(lista));
  }

  remover(t: Transacao) {
    this.api.remover(t._id).subscribe(() => this.carregar());
  }
}
