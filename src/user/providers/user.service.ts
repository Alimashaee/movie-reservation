import {
  BadRequestException,
  forwardRef,
  Inject,
  Injectable,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../user.schema';
import { Model } from 'mongoose';
import { HashingProvider } from 'src/auth/providers/hashing.provider';
import { CreateUserDto } from '../dtos/create-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
    @Inject(forwardRef(() => HashingProvider))
    private readonly hashingProvider: HashingProvider,
  ) {}

  async create(user: CreateUserDto) {
    const existingUser = await this.findOneByEmail(user.email);

    if (existingUser)
      throw new BadRequestException(
        'A user with this email already exists, please provide another email',
      );

    // You also want to hash the password
    const newUser = {
      ...user,
      password: await this.hashingProvider.hashPassword(user.password),
    };
    return await this.userModel.create(newUser);
  }

  public async findOneByEmail(email: string) {
    const user = this.userModel.findOne({ email });

    return user;
  }
}
