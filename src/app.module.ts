import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { EmpreendimentosModule } from './empreendimentos/empreendimentos.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Empreendimento } from './empreendimentos/entities/empreendimento.entity';

@Module({
  imports: [TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [Empreendimento],
      synchronize: false, 
      migrations: ['dist/migrations/*.js'],
      migrationsRun: true, 
    }),    
    EmpreendimentosModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
