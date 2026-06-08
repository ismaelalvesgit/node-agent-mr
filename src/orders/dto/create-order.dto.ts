import { IsArray, IsString, ValidateNested, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class CreateOrderItemDto {
  @IsString()
  @ApiProperty({ description: 'Product ID' })
  productId: string;

  @IsNumber()
  @ApiProperty({ description: 'Quantity' })
  quantity: number;

  @IsNumber()
  @ApiProperty({ description: 'Stock' })
  stock: number;

  @IsNumber()
  @ApiProperty({ description: 'Price' })
  price: number;
}

export class CreateOrderDto {
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  @ApiProperty({
    description: 'Order Items',
    type: () => [CreateOrderItemDto],
    isArray: true,
  })
  items: CreateOrderItemDto[];
}
