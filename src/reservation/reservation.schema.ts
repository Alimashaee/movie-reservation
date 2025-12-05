import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type ReservationDocument = HydratedDocument<Reservation>;
@Schema()
export class Reservation {
  @Prop({ ref: 'Movie', required: true })
  movieId: string;
  @Prop({ ref: 'User', required: true })
  userId: string;
  @Prop({ ref: 'Seat', required: true })
  seatId: string;
}

export const ReservationSchema = SchemaFactory.createForClass(Reservation);
