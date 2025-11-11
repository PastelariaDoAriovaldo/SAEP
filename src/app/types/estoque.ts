export interface Estoque {
    idEstoque: number;
    localizacao: string;
    quantidade: number;
    produto: {
      id: number;
      nome?: string;
    };
    ultimaMovimentacao?: { // Propriedade opcional para o front-end
        tipo: 'ENTRADA' | 'SAIDA';
        quantidade: number;
    }
  }