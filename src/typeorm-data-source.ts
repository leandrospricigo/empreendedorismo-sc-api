import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { join } from 'path';
import { Empreendimento } from './empreendimentos/entities/empreendimento.entity';

export default new DataSource({
  type: 'sqlite',
  database: join(process.cwd(), 'database.sqlite'),
  entities: [Empreendimento],
  migrations: [join(process.cwd(), 'src', 'migrations', '*.ts')], 
  synchronize: false,
});