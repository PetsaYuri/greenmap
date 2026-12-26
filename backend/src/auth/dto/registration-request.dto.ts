import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import { IsEmail, IsNotEmpty, IsString } from 'class-validator'

export class RegistrationRequestDto {
  @ApiProperty({
    type: String,
    format: 'email',
    description: 'Email of the new user, unique regardless of letter case',
    example: 'user@example.com',
  })
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail()
  email: string

  @ApiProperty({
    type: String,
    format: 'password',
    description:
      'Password of the new user, its length limits are set by PASSWORD_MIN_LENGTH and PASSWORD_MAX_LENGTH',
    example: 'my-strong-password',
  })
  @IsString()
  @IsNotEmpty()
  password: string
}
