import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";
import { IsArray, IsNumber, IsString } from "class-validator";

export enum OrderStatus {
  PENDING = 'PENDING',
  CANCELED = 'CANCELED',
  INVOICED = 'INVOICED',
}

export class OrderItem {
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

export class Order {
  @ApiProperty({ description: 'Order ID' })
  @IsString()
  id: string;
  @ApiProperty({ description: 'Order Status' })
  @IsString()
  status: OrderStatus;
  @ApiProperty({ 
    description: 'Order Items',
    type: () => [OrderItem],
    isArray: true,
  })
  @IsArray()
  @Type(() => OrderItem)
  items: OrderItem[];
}
