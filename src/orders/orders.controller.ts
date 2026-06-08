import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { Order } from './entities/order.entity';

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

  @Get(':id')
  @ApiOperation({ summary: 'Find order by ID' })
  @ApiOkResponse({ type: Order })
  findOne(
    @Param('id')
    id: string,
  ) {
    return this.ordersService.findById(id);
  }

  @Patch(':id/invoice')
  @ApiOperation({ summary: 'Invoice order' })
  @ApiOkResponse({ type: Order })
  invoice(
    @Param('id')
    id: string,
  ) {
    return this.ordersService.invoice(id);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: 'Cancel order' })
  @ApiOkResponse({ type: Order })
  cancel(
    @Param('id')
    id: string,
  ) {
    return this.ordersService.cancel(id);
  }
}
