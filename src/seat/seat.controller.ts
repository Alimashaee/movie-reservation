import { Body, Controller, Post } from '@nestjs/common';
import { SeatService } from './providers/seat.service';
import { Auth } from '../auth/decorators/auth.decorator';
import { AuthType } from '../auth/enums/auth-type.enum';
import { CreateManySeatsDto } from './dtos/create-many-seats.dto';

@Controller('seats')
export class SeatController {
  constructor(private readonly seatService: SeatService) {}
  @Post('/create-many')
  @Auth(AuthType.None)
  createMany(@Body() createManySeatsDto: CreateManySeatsDto) {
    return this.seatService.createMany(createManySeatsDto);
  }
}
