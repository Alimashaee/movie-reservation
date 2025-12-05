import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateReservationDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  movieId: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  seatId: string;
}
