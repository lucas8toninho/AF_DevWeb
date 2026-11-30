export interface Transacao {
  _id: string;
  descricao: string;
  tipo: string; // 'receita' (entrada) ou 'despesa' (saída)
  categoria: string;
  valor: number;
  data: string;
}

// Categorias e a cor de cada uma
export const CATEGORIAS: Record<string, string> = {
  'Alimentação': '#d9480f',
  'Moradia': '#7048e8',
  'Transporte': '#1c7ed6',
  'Saúde': '#d6336c',
  'Lazer': '#a16207',
  'Salário': '#0b8a5f',
  'Outros': '#6c757d',
};

export function cor(categoria: string): string {
  return CATEGORIAS[categoria] ?? '#6c757d';
}
