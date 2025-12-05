import { Module } from '@nestjs/common';
import { SeatController } from './seat.controller';
import { SeatService } from './providers/seat.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Seat, SeatSchema } from './seat.schema';
import { CreateManySeatsProvider } from './providers/create-many-seats.provider';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Seat.name, schema: SeatSchema }]),
  ],
  exports: [SeatService],
  controllers: [SeatController],
  providers: [SeatService, CreateManySeatsProvider],
})
export class SeatModule {}
