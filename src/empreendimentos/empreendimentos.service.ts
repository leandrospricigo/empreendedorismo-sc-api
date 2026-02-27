import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateEmpreendimentoDto } from './dto/create-empreendimento.dto';
import { UpdateEmpreendimentoDto } from './dto/update-empreendimento.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Empreendimento, SegmentoAtuacao, StatusEmpreendimento } from './entities/empreendimento.entity';
import { Like, Repository } from 'typeorm';

@Injectable()
export class EmpreendimentosService {
    constructor(
    @InjectRepository(Empreendimento)
    private readonly repo: Repository<Empreendimento>,
  ) {}

  create(dto: CreateEmpreendimentoDto) {
    const entity = this.repo.create(dto);
    return this.repo.save(entity);
  }

  findAll() {
    return this.repo.find({ order: { nomeEmpreendimento: 'ASC' } });
  }


  async findOne(id: string) {
    const entity = await this.repo.findOne({ where: { id } });
    if (!entity) throw new NotFoundException('Empreendimento não encontrado');
    return entity;
  }

  async update(id: string, dto: UpdateEmpreendimentoDto) {
    const entity = await this.findOne(id);
    Object.assign(entity, dto);
    return this.repo.save(entity);
  }

  async remove(id: string) {
    const entity = await this.findOne(id);
    await this.repo.remove(entity);
    return { deleted: true, id };
  }
}
