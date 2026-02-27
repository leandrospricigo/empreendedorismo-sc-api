import { DataSource } from 'typeorm';
import { Empreendimento, SegmentoAtuacao, StatusEmpreendimento } from './empreendimentos/entities/empreendimento.entity';

export async function runSeed(dataSource: DataSource) {
  const repo = dataSource.getRepository(Empreendimento);

  const count = await repo.count();
  if (count > 0) {
    console.log('Seed já executado.');
    return;
  }

  const dados = [
    {
      nomeEmpreendimento: 'Tech Joinville',
      nomeEmpreendedorResponsavel: 'Carlos Silva',
      municipioSC: 'Joinville',
      segmentoAtuacao: SegmentoAtuacao.TECNOLOGIA,
      contato: 'carlos@techjoinville.com',
      status: StatusEmpreendimento.ATIVO,
    },
    {
      nomeEmpreendimento: 'Agro SC',
      nomeEmpreendedorResponsavel: 'Fernanda Oliveira',
      municipioSC: 'Chapecó',
      segmentoAtuacao: SegmentoAtuacao.AGRONEGOCIO,
      contato: 'fernanda@agrosc.com',
      status: StatusEmpreendimento.ATIVO,
    },
    {
      nomeEmpreendimento: 'Comércio Blumenau',
      nomeEmpreendedorResponsavel: 'João Pereira',
      municipioSC: 'Blumenau',
      segmentoAtuacao: SegmentoAtuacao.COMERCIO,
      contato: 'joao@comercioblumenau.com',
      status: StatusEmpreendimento.INATIVO,
    },
  ];

  await repo.save(dados);

  console.log('Seed executado com sucesso!');
}