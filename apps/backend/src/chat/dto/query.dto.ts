import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class QueryDto {
  @ApiProperty({ example: 'session-123', description: 'Identificador técnico de sesión generado por el frontend.' })
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  sessionId!: string;

  @ApiProperty({ example: '¿Qué necesito para pagar el predial?', description: 'Consulta ciudadana en lenguaje natural.' })
  @IsString()
  @MaxLength(500)
  message!: string;
}
