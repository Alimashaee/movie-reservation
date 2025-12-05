import {
  forwardRef,
  Inject,
  Injectable,
  NotFoundException,
  RequestTimeoutException,
  UnauthorizedException,
} from '@nestjs/common';
import { SignInDto } from '../dtos/sign-in.dto';
import { UserService } from 'src/user/providers/user.service';
import { HashingProvider } from './hashing.provider';
import { JwtService } from '@nestjs/jwt';
import type { ConfigType } from '@nestjs/config';
import jwtConfig from '../config/jwt.config';

@Injectable()
export class SignInProvider {
  constructor(
    // Injecting UsersService
    @Inject(forwardRef(() => UserService))
    private readonly usersService: UserService,
    // Injecting HashingProvider
    private readonly hashingProvider: HashingProvider,
    // Injecting jwtService
    private readonly jwtService: JwtService,
    // Injecting JwtConfig
    @Inject(jwtConfig.KEY)
    private readonly jwtConfiguration: ConfigType<typeof jwtConfig>,
  ) {}

  public async signIn(signInDto: SignInDto) {
    // Find the user via email
    const user = await this.usersService.findOneByEmail(signInDto.email);
    // Throw exception if not found (It is handled in the above method)
    if (!user) throw new NotFoundException();
    // Compare the passwords
    const IsCorrectPassword = await this.hashingProvider.comparePassword(
      signInDto.password,
      user.password,
    );
    if (!IsCorrectPassword)
      throw new UnauthorizedException('Wrong password or email');
    // Send confirmation and access token
    let accessToken: string;
    try {
      accessToken = await this.jwtService.signAsync(
        {
          sub: user.id,
          email: user.email,
          role: user?.role,
        },
        {
          secret: this.jwtConfiguration.secret,
          issuer: this.jwtConfiguration.issuer,
          audience: this.jwtConfiguration.audience,
          expiresIn: this.jwtConfiguration.accessTokenTTL,
        },
      );
    } catch (error) {
      throw new RequestTimeoutException('Failed to generate access token');
    }

    return {
      accessToken,
    };
  }
}
