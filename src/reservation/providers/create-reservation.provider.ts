import {
  ConflictException,
  Inject,
  Injectable,
  RequestTimeoutException,
  Scope,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Reservation } from '../reservation.schema';
import { CreateReservationDto } from '../dtos/create-reservation.dto';
import { MovieService } from '../../movie/providers/movie.service';
import { SeatService } from '../../seat/providers/seat.service';
import { REQUEST_USER_KEY } from '../../auth/constants/auth.constant';
import { REQUEST } from '@nestjs/core';

@Injectable({ scope: Scope.REQUEST })
export class CreateReservationProvider {
  constructor(
    @InjectModel(Reservation.name)
    private readonly reservationModel: Model<Reservation>,
    private readonly movieService: MovieService,
    private readonly seatService: SeatService,
    @Inject(REQUEST) private readonly request: Request,
  ) {}

  public async createReservation(createReservationDto: CreateReservationDto) {
    //  Check if movie exists
    await this.movieService.findOneById(createReservationDto.movieId);

    //  Check if seat exists
    await this.seatService.findOneById(createReservationDto.seatId);

    // Check for duplicate data
    const userId: string = this.request[REQUEST_USER_KEY].sub;
    const new_reservation = {
      ...createReservationDto,
      userId,
    };
    const existingReservation =
      await this.reservationModel.findOne(createReservationDto);
    if (existingReservation) {
      if (existingReservation.userId === userId) {
        throw new ConflictException('You already reserved this seat');
      }
      throw new ConflictException('This seat has already been reserved');
    }

    try {
      await this.reservationModel.create(new_reservation);
    } catch {
      throw new RequestTimeoutException("Couldn't connect to the database");
    }

    return { status: 'success', message: 'Reservation created successfully' };
  }
}
