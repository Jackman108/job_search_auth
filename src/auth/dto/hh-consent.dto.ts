import { ApiProperty } from '@nestjs/swagger';
import { Equals, IsBoolean } from 'class-validator';

export class HhConsentDto {
    @ApiProperty({ example: true })
    @IsBoolean()
    @Equals(true, { message: 'HH consent is required' })
    acceptHh: boolean;
}
