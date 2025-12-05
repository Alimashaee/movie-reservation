import { Injectable } from '@nestjs/common';
import { CreateReservationDto } from '../dtos/create-reservation.dto';
import { CreateReservationProvider } from './create-reservation.provider';

@Injectable()
export class ReservationService {
  constructor(
    private readonly createReservationProvider: CreateReservationProvider,
  ) {}

  public createReservation(createReservationDto: CreateReservationDto) {
    return this.createReservationProvider.createReservation(
      createReservationDto,
    );
  }
}
