export interface IUser {
  _id?: string;
  nome: string;
  email: string;
  senha: string;
  telefone?: string;
  dataCadastro?: Date;
  planoAtivo?: string;
  role: 'aluno' | 'admin';
}

export interface IPlano {
  _id?: string;
  nome: string;
  preco: number;
  periodo: 'mensal' | 'semestral' | 'anual';
  acessoDuracao: string;
  aulasPorSemana: number;
  horasPorDia: number;
  correcoesPorSemana: number;
  destaque?: boolean;
  descricao?: string;
}

export interface IDepoimento {
  _id?: string;
  nomeAluno: string;
  fotoUrl?: string;
  depoimento: string;
  nota?: string;
  aprovacao?: string;
  dataPublicacao?: Date;
  aprovado: boolean;
}

export interface IContato {
  _id?: string;
  nome: string;
  email: string;
  telefone?: string;
  mensagem: string;
  dataEnvio?: Date;
  respondido: boolean;
}

export interface IServico {
  _id?: string;
  titulo: string;
  descricao: string;
  imagemUrl?: string;
  ordem: number;
}

export interface AuthRequest extends Request {
  userId?: string;
  userRole?: string;
}
