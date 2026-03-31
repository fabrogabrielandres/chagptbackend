
import { IsInt, IsOptional, IsString } from 'class-validator';

export class OrthographyDto {

    @IsOptional()
    @IsInt()
    readonly maxTokens: number;


    @IsString()
    readonly prompt: string;
}