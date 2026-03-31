import { Injectable } from '@nestjs/common';
import { OrthographyDto } from './dtos';
import { orthographyCheckUseCase } from './use-cases';

@Injectable()
export class GptService {
    async orthographyCheck(orthographyDto: OrthographyDto) {
        return await orthographyCheckUseCase(orthographyDto);
    }
}
