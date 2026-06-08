import {
  IsArray,
  IsString,
  ValidateNested,
  IsNumber,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, OmitType } from '@nestjs/swagger';
import { OrderStatus } from '../entities/order.entity';

class OrderItemDto {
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
  @Min(1)
  price: number;
}

export class OrderDto {
  @ApiProperty({ description: 'Order ID' })
  @IsString()
  id: string;

  @ApiProperty({ description: 'Order Status' })
  @IsString()
  status: OrderStatus;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  @ApiProperty({
    description: 'Order Items',
    type: () => [OrderItemDto],
  })
  items: OrderItemDto[];
}

export class CreateOrderDto extends OmitType(OrderDto, [
  'id',
  'status',
] as const) {}

export class UpdateStockDto {
  @IsString()
  @ApiProperty({ description: 'Product ID' })
  productId: string;

  @IsNumber()
  @ApiProperty({ description: 'Stock' })
  @Min(1)
  stock: number;
}
