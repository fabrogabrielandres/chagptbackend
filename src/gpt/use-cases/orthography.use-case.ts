import { OrthographyDto } from "../dtos";


interface Options {
    prompt: string;
}

export const orthographyCheckUseCase = async (orthographyDto: Options) => {
    const { prompt } = orthographyDto;
    return {
        prompt
    }
}