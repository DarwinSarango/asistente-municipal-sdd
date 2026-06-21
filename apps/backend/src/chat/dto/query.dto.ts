import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class QueryDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  sessionId!: string;

  @IsString()
  @MaxLength(500)
  message!: string;
}
