import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, Max, Min } from 'class-validator';

export class CreateSeatDto {
  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  @Min(1, { message: 'Minimum number of rows is 1' })
  @Max(2, { message: 'Maximum number of rows is 10' })
  row: number;

  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  @Min(1, { message: 'Minimum number of columns is 1' })
  @Max(5, { message: 'Maximum number of columns is 10' })
  column: number;

  @ApiProperty()
  @IsInt()
  @IsNotEmpty()
  @Min(1, { message: 'Minimum number of seats is 1' })
  @Max(10, { message: 'Maximum number of seats is 100' })
  number: number;
}
