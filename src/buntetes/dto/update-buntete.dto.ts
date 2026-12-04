import { PartialType } from '@nestjs/mapped-types';
import { CreateBunteteDto } from './create-buntete.dto.js';

export class UpdateBunteteDto extends PartialType(CreateBunteteDto) {}
