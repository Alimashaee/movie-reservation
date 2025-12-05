import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type SeatDocument = HydratedDocument<Seat>;

@Schema()
export class Seat {
  @Prop()
  row: number;
  @Prop()
  column: number;
  @Prop()
  number: number;
}

export const SeatSchema = SchemaFactory.createForClass(Seat);
