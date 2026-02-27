import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';
import { SegmentoAtuacao, StatusEmpreendimento } from '../entities/empreendimento.entity';

export class CreateEmpreendimentoDto {
  @ApiProperty({ example: 'Startup XPTO', maxLength: 200 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  nomeEmpreendimento: string;

  @ApiProperty({ example: 'Maria da Silva', maxLength: 200 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  nomeEmpreendedorResponsavel: string;

  @ApiProperty({ example: 'Joinville', maxLength: 120 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  municipioSC: string;

  @ApiProperty({ enum: SegmentoAtuacao, example: SegmentoAtuacao.TECNOLOGIA })
  @IsEnum(SegmentoAtuacao)
  segmentoAtuacao: SegmentoAtuacao;

  @ApiProperty({ example: 'contato@empresa.com.br', maxLength: 200 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  contato: string;

  @ApiProperty({ enum: StatusEmpreendimento, required: false, default: StatusEmpreendimento.ATIVO })
  @IsOptional()
  @IsEnum(StatusEmpreendimento)
  status?: StatusEmpreendimento;
}