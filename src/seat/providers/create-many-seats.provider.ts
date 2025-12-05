import { Injectable } from '@nestjs/common';
import { InjectConnection, InjectModel } from '@nestjs/mongoose';
import { Connection, Model } from 'mongoose';
import { Seat } from '../seat.schema';
import { CreateManySeatsDto } from '../dtos/create-many-seats.dto';

@Injectable()
export class CreateManySeatsProvider {
  constructor(
    @InjectModel('Seat') private readonly seatModel: Model<Seat>,
    @InjectConnection()
    private readonly connection: Connection,
  ) {}

  async createMany(createManySeatsDto: CreateManySeatsDto) {
    const session = await this.connection.startSession();
    session.startTransaction();

    try {
      for (const seat of createManySeatsDto.seats) {
        await this.seatModel.create(seat);
      }
      await session.commitTransaction();
      await session.endSession();
      return { status: 'success' };
    } catch {
      await session.abortTransaction();
      await session.endSession();
    }
  }
}
