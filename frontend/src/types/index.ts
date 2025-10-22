export interface User {
  id: string;
  nome: string;
  email: string;
  telefone?: string;
  dataCadastro?: string;
  planoAtivo?: Plano;
  role: 'aluno' | 'admin';
}

export interface Plano {
  _id: string;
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

export interface Depoimento {
  _id: string;
  nomeAluno: string;
  fotoUrl?: string;
  depoimento: string;
  nota?: string;
  aprovacao?: string;
  dataPublicacao?: string;
  aprovado: boolean;
}

export interface Contato {
  nome: string;
  email: string;
  telefone?: string;
  mensagem: string;
}

export interface Servico {
  _id: string;
  titulo: string;
  descricao: string;
  imagemUrl?: string;
  ordem: number;
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export type RootStackParamList = {
  Splash: undefined;
  Login: undefined;
  Register: undefined;
  MainTabs: undefined;
};

export type MainTabsParamList = {
  Home: undefined;
  Sobre: undefined;
  Servicos: undefined;
  Precos: undefined;
  Alunos: undefined;
  Perfil: undefined;
};
