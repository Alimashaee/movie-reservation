import { Module } from '@nestjs/common';
import { MovieController } from './movie.controller';
import { MovieService } from './providers/movie.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Movie, MovieSchema } from './movie.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Movie.name, schema: MovieSchema }]),
  ],
  exports: [MovieService],
  controllers: [MovieController],
  providers: [MovieService],
})
export class MovieModule {}
