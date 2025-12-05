import { Body, Controller, Post } from '@nestjs/common';
import { ReservationService } from './providers/reservation.service';
import { CreateReservationDto } from './dtos/create-reservation.dto';
import { AuthType } from '../auth/enums/auth-type.enum';
import { Auth } from '../auth/decorators/auth.decorator';

@Controller('reservations')
export class ReservationController {
  constructor(private readonly reservationService: ReservationService) {}
  @Post()
  createReservation(@Body() createReservationDto: CreateReservationDto) {
    return this.reservationService.createReservation(createReservationDto);
  }
}
