import {
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { CreateManySeatsProvider } from './create-many-seats.provider';
import { CreateManySeatsDto } from '../dtos/create-many-seats.dto';
import { Seat, SeatDocument } from '../seat.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class SeatService {
  constructor(
    @InjectModel(Seat.name) private readonly seatModel: Model<Seat>,
    private readonly createManySeats: CreateManySeatsProvider,
  ) {}

  public async findOneById(id: string) {
    let seat: SeatDocument | null;
    try {
      seat = await this.seatModel.findById(id);
    } catch {
      throw new RequestTimeoutException({
        message: "Couldn't connect to the database",
      });
    }
    if (!seat) {
      throw new NotFoundException('seat not found');
    }
    return { status: 'success', seat };
  }

  public async createMany(createManySeatsDto: CreateManySeatsDto) {
    return await this.createManySeats.createMany(createManySeatsDto);
  }
}
