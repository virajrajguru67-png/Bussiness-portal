import { IsString, IsNotEmpty, IsInt, IsBoolean, IsOptional } from 'class-validator';

export class CreateTaskDto {
  @IsString()
  @IsNotEmpty()
  workflowId: string;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsInt()
  order: number;

  @IsBoolean()
  @IsOptional()
  required?: boolean;
}




