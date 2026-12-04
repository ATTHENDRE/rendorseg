import { IsBoolean, IsInt, IsOptional, IsString, Matches, Min} from "class-validator";


export class CreateBunteteDto {

    @IsString()
    @Matches(/^[A-Z]{2}-[A-Z]{2}-[0-9]{3}$/gm, {message: "Érvénytelen formátum, az elvárt AA-BB-123"})
    licencePlate: string;

    @IsInt()
    speed: number;

    @IsInt()
    @Min(0)
    fine: number;

    @IsOptional()
    @IsBoolean()
    active?: boolean;
}




