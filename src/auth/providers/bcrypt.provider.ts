import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { HashingProvider } from './hashing.provider';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class BcryptProvider implements HashingProvider {
  private readonly saltRounds = 12;
  public async hashPassword(password: string): Promise<string> {
    try {
      // generate salt
      const salt = await bcrypt.genSalt(this.saltRounds);
      const hashedPassword = await bcrypt.hash(password, salt);
      return hashedPassword;
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error('Password hashing failed:', error.message);
      } else {
        console.error('Password hashing failed with unknown error:', error);
      }
      throw new InternalServerErrorException('Failed to hash password');
    }
  }

  public comparePassword(
    password: string,
    encryptedPassword: string,
  ): Promise<boolean> {
    return bcrypt.compare(password, encryptedPassword);
  }
}
