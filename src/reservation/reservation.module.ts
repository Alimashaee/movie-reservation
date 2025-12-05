import { Module } from '@nestjs/common';
import { ReservationController } from './reservation.controller';
import { ReservationService } from './providers/reservation.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Reservation, ReservationSchema } from './reservation.schema';
import { CreateReservationProvider } from './providers/create-reservation.provider';
import { MovieModule } from '../movie/movie.module';
import { SeatModule } from '../seat/seat.module';
import { REQUEST } from '@nestjs/core';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Reservation.name, schema: ReservationSchema },
    ]),
    MovieModule,
    SeatModule,
  ],
  controllers: [ReservationController],
  providers: [ReservationService, CreateReservationProvider],
})
export class ReservationModule {}
