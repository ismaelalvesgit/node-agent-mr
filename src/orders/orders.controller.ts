import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto, OrderDto, UpdateStockDto } from './dto/order.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';

@Controller('orders')
@ApiTags('Orders')
@Controller({
  path: 'orders',
  version: '1',
})
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Create order' })
  create(
    @Body()
    body: CreateOrderDto,
  ) {
    return this.ordersService.create(body.items);
  }

  @Patch('stock')
  @ApiOperation({ summary: 'Update stock' })
  updateStock(
    @Body()
    body: UpdateStockDto,
  ) {
    return this.ordersService.updateStock(body.productId, body.stock);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Find order by ID' })
  @ApiOkResponse({ type: OrderDto })
  findOne(
    @Param('id')
    id: string,
  ) {
    return this.ordersService.findById(id);
  }

  @Patch(':id/invoice')
  @ApiOperation({ summary: 'Invoice order' })
  @ApiOkResponse({ type: OrderDto })
  invoice(
    @Param('id')
    id: string,
  ) {
    return this.ordersService.invoice(id);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancel order' })
  @ApiOkResponse({ type: OrderDto })
  cancel(
    @Param('id')
    id: string,
  ) {
    return this.ordersService.cancel(id);
  }
}
