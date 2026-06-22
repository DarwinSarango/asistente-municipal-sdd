import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayMinSize, IsArray, IsBoolean, IsInt, IsNotEmpty, IsString, Min, ValidateNested } from 'class-validator';

export class RequisitoInputDto {
  @ApiProperty({ example: 'Copia de cédula' })
  @IsString()
  @IsNotEmpty()
  descripcion!: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  obligatorio!: boolean;
}

export class KeywordInputDto {
  @ApiProperty({ example: 'predial' })
  @IsString()
  @IsNotEmpty()
  valor!: string;

  @ApiProperty({ example: 1, minimum: 1 })
  @IsInt()
  @Min(1)
  peso!: number;
}

export class TramiteInputDto {
  @ApiProperty({ example: 'Pago predial' })
  @IsString()
  @IsNotEmpty()
  nombre!: string;

  @ApiProperty({ example: 'Pago anual del impuesto predial urbano o rural.' })
  @IsString()
  @IsNotEmpty()
  descripcion!: string;

  @ApiProperty({ example: 'Según avalúo catastral' })
  @IsString()
  @IsNotEmpty()
  costo!: string;

  @ApiProperty({ example: 'Lunes a viernes, 08h00 a 17h00' })
  @IsString()
  @IsNotEmpty()
  horario!: string;

  @ApiProperty({ example: 'Inmediato' })
  @IsString()
  @IsNotEmpty()
  tiempoEstimado!: string;

  @ApiProperty({ example: true })
  @IsBoolean()
  activo!: boolean;

  @ApiProperty({ type: [RequisitoInputDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => RequisitoInputDto)
  requisitos!: RequisitoInputDto[];

  @ApiProperty({ type: [KeywordInputDto] })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => KeywordInputDto)
  keywords!: KeywordInputDto[];
}
