import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Transacao } from '../models/transacao';

const API = 'http://localhost:3000/api/transacoes';

@Injectable({ providedIn: 'root' })
export class TransacaoService {
  private http = inject(HttpClient);

  listar() {
    return this.http.get<Transacao[]>(API);
  }

  criar(transacao: Omit<Transacao, '_id'>) {
    return this.http.post<Transacao>(API, transacao);
  }

  remover(id: string) {
    return this.http.delete(`${API}/${id}`);
  }
}
