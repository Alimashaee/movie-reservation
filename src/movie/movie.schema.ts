import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type MovieDocument = HydratedDocument<Movie>;
@Schema()
export class Movie {
  @Prop()
  name: string;

  @Prop()
  description: string;

  @Prop()
  imageURL?: string;

  @Prop()
  showTime: Date;
}

export const MovieSchema = SchemaFactory.createForClass(Movie);
