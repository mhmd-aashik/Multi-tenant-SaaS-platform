import { IsString, IsOptional, Length, MaxLength } from 'class-validator';

import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProjectDto {
  @ApiProperty({ example: 'E-commerce Platform' })
  @IsString()
  @Length(2, 150)
  name: string;

  @ApiPropertyOptional({
    example: 'Multi-vendor marketplace',
  })
  @IsOptional()
  @IsString()
  @MaxLength(2000)
  description?: string;
}
