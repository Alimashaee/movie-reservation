import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CreateMovieDto } from './dtos/create-movie.dto';
import { MovieService } from './providers/movie.service';
import { GetMovieParamDto } from './dtos/get-movie-param.dto';
import { Auth } from 'src/auth/decorators/auth.decorator';
import { AuthType } from 'src/auth/enums/auth-type.enum';

@Controller('movies')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @Get('{/:id}')
  @Auth(AuthType.None)
  async getMovie(@Param() getMovieParam: GetMovieParamDto) {
    const { id } = getMovieParam;
    if (id) {
      return this.movieService.findOneById(id);
    }
    return this.movieService.findAll();
  }

  @Post()
  @Auth(AuthType.ADMIN)
  async create(@Body() createMovieDto: CreateMovieDto) {
    return await this.movieService.createMovie(createMovieDto);
  }
}
