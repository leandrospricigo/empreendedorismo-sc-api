import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum SegmentoAtuacao {
  TECNOLOGIA = 'Tecnologia',
  COMERCIO = 'Comércio',
  INDUSTRIA = 'Indústria',
  SERVICOS = 'Serviços',
  AGRONEGOCIO = 'Agronegócio',
}

export enum StatusEmpreendimento {
  ATIVO = 'ativo',
  INATIVO = 'inativo',
}

@Entity('empreendimentos')
export class Empreendimento {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 200 })
  nomeEmpreendimento: string;

  @Column({ length: 200 })
  nomeEmpreendedorResponsavel: string;

  @Column({ length: 120 })
  municipioSC: string;

  @Column({ type: 'text' })
  segmentoAtuacao: SegmentoAtuacao;

  @Column({ length: 200 })
  contato: string; 

  @Column({ type: 'text', default: StatusEmpreendimento.ATIVO })
  status: StatusEmpreendimento;
}