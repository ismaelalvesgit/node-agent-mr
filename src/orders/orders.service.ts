import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from '@nestjs/common';
import { Order, OrderItem, OrderStatus } from './entities/order.entity';
import { randomUUID } from 'crypto';

@Injectable()
export class OrdersService {
  private readonly orders: Order[] = [];

  updateStock(productId: string, stock: number) {
    const ordersToUpdate = this.orders.filter((order) =>
      order.items.some((item) => item.productId === productId),
    );

    for (const order of ordersToUpdate) {
      for (const item of order.items) {
        if (item.productId === productId) {
          item.stock = stock;
        }
      }
    }

    return ordersToUpdate;
  }

  create(items: OrderItem[]): Order {
    const order: Order = {
      id: randomUUID(),
      status: OrderStatus.PENDING,
      items,
    };

    this.orders.push(order);

    return order;
  }

  findById(id: string): Order {
    const order = this.orders.find((order) => order.id === id);

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  invoice(id: string) {
    const order = this.findById(id);

    if (order.status === OrderStatus.CANCELED) {
      throw new BadRequestException('Canceled order cannot be invoiced');
    }

    if (order.status === OrderStatus.INVOICED) {
      throw new BadRequestException('Order already invoiced');
    }

    if (order.items.length === 0) {
      throw new BadRequestException('Order must contain items');
    }

    for (const item of order.items) {
      if (item.stock < item.quantity) {
        throw new BadRequestException(
          `Insufficient stock for product ${item.productId}`,
        );
      }
    }

    order.status = OrderStatus.INVOICED;

    const total = order.items.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0,
    );

    return {
      orderId: order.id,
      total,
      freeShipping: total > 500,
    };
  }

  cancel(id: string) {
    const order = this.findById(id);

    order.status = OrderStatus.CANCELED;

    return order;
  }
}
