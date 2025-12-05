import {
  Injectable,
  NotFoundException,
  RequestTimeoutException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateMovieDto } from 'src/movie/dtos/create-movie.dto';
import { Movie, MovieDocument } from 'src/movie/movie.schema';

@Injectable()
export class MovieService {
  constructor(
    @InjectModel(Movie.name) private readonly movieModel: Model<MovieDocument>,
  ) {}

  public async createMovie(createMovieDto: CreateMovieDto) {
    try {
      const newMovie = await this.movieModel.create(createMovieDto);
      return newMovie;
    } catch {
      throw new RequestTimeoutException(
        "Couldn't process the request at the moment, try again later",
        {
          description: 'Failed to connect to the database',
        },
      );
    }
  }

  public async findAll() {
    try {
      const movies = await this.movieModel.find();

      return { status: 'ok', data: { movies } };
    } catch {
      throw new RequestTimeoutException(
        "Couldn't process the request at the moment, try again later",
        {
          description: 'Failed to connect to the database',
        },
      );
    }
  }

  public async findOneById(id: string) {
    let movie: MovieDocument | null;
    try {
      movie = await this.movieModel.findById(id);
    } catch {
      throw new RequestTimeoutException(
        "Couldn't process the request at the moment, try again later",
        {
          description: 'Failed to connect to the database',
        },
      );
    }
    if (!movie) {
      throw new NotFoundException('Movie not found');
    }
    return { status: 'ok', movie };
  }
}
