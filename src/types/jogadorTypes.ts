import type { PersonagemType } from './personagemTypes';

export type JogadorType = {
  id: string;
  nome: string;
  apelido: string;
  login: string;
  senha: string;
  personagens: PersonagemType[];
};
