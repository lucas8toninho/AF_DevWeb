import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { CATEGORIAS } from '../../models/transacao';
import { TransacaoService } from '../../services/transacao.service';

@Component({
  selector: 'app-formulario',
  imports: [ReactiveFormsModule],
  templateUrl: './formulario.html',
})
export class Formulario {
  private api = inject(TransacaoService);
  private fb = inject(FormBuilder);

  criada = output<void>();
  categorias = Object.keys(CATEGORIAS);

  form = this.fb.nonNullable.group({
    tipo: 'despesa',
    descricao: '',
    valor: this.fb.control<number | null>(null),
    categoria: 'Alimentação',
    data: new Date().toLocaleDateString('sv-SE'), // hoje, no formato aaaa-mm-dd
  });

  enviar() {
    const v = this.form.getRawValue();
    if (!v.descricao.trim() || !v.valor || v.valor <= 0) return;

    this.api
      .criar({
        tipo: v.tipo,
        descricao: v.descricao.trim(),
        valor: v.valor,
        categoria: v.categoria,
        data: v.data,
      })
      .subscribe(() => {
        this.form.patchValue({ descricao: '', valor: null });
        this.criada.emit();
      });
  }
}
