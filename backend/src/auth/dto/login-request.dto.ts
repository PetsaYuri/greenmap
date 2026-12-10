import { ApiProperty } from '@nestjs/swagger'
import { Transform } from 'class-transformer'
import { IsEmail, IsNotEmpty, IsString } from 'class-validator'

export class LoginRequestDto {
  @ApiProperty({
    type: String,
    format: 'email',
    description: 'Email of the user',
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
    description: 'Password of the user',
    example: 'my-strong-password',
  })
  @IsString()
  @IsNotEmpty()
  password: string
}
