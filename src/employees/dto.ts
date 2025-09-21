import { IsNumber, IsString, MinLength } from 'class-validator';

export class CreateEmployeeDto {
  @IsString() @MinLength(3) fullName!: string;

  @IsNumber() basePay!: number;

  @IsString() currency!: string;
}
export class UpdateEmployeeDto extends CreateEmployeeDto {}
