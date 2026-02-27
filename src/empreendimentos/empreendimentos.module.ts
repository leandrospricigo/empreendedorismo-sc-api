import { Module } from '@nestjs/common';
import { EmpreendimentosService } from './empreendimentos.service';
import { EmpreendimentosController } from './empreendimentos.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Empreendimento } from './entities/empreendimento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Empreendimento])],
  controllers: [EmpreendimentosController],
  providers: [EmpreendimentosService],
})
export class EmpreendimentosModule {}
