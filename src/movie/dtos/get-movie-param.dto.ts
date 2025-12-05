import { IsOptional, IsString } from 'class-validator';

export class GetMovieParamDto {
  @IsString()
  @IsOptional()
  id?: string;
}
