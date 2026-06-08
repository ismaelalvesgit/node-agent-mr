import { Test, TestingModule } from '@nestjs/testing';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { Order, OrderStatus } from './entities/order.entity';

describe('OrdersController', () => {
  let ordersController: OrdersController;
  let order: Order;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [OrdersService],
    }).compile();

    ordersController = app.get<OrdersController>(OrdersController);
    order = ordersController.create({
      items: [
        {
          price: 10,
          quantity: 1,
          productId: '1',
          stock: 10,
        },
      ],
    });
  });

  it('should create order', () => {
    expect(
      ordersController.create({
        items: [
          {
            price: 10,
            quantity: 1,
            productId: '1',
            stock: 10,
          },
        ],
      }).id,
    ).toBeDefined();
  });

  it('should find order by ID', () => {
    const item = order.items[0];
    const productId = item.productId;
    const stock = item.stock;
    expect(
      ordersController.updateStock({
        productId,
        stock: stock + 10,
      })[0].items[0].stock,
    ).toBe(stock + 10);
  });

  it('should find order by ID', () => {
    expect(ordersController.findOne(order.id)).toBe(order);
  });

  it('should cancel order', () => {
    expect(ordersController.cancel(order.id).status).toBe(OrderStatus.CANCELED);
  });

  it('should generate invoice for order', () => {
    expect(ordersController.invoice(order.id).freeShipping).toBe(false);
  });

  it('should error when generating invoice for Canceled order', () => {
    ordersController.cancel(order.id);
    expect(() => ordersController.invoice(order.id)).toThrow(
      'Canceled order cannot be invoiced',
    );
  });

  it('should error when generating invoice for already invoiced order', () => {
    ordersController.invoice(order.id);
    expect(() => ordersController.invoice(order.id)).toThrow(
      'Order already invoiced',
    );
  });

  it('should error when generating invoice for not itens in order', () => {
    const empty = ordersController.create({
      items: [],
    });
    expect(() => ordersController.invoice(empty.id)).toThrow(
      'Order must contain items',
    );
  });

  it('should error when generating invoice for insufficient stock order', () => {
    const insufficient = ordersController.create({
      items: [
        {
          price: 10,
          quantity: 10,
          productId: '1',
          stock: 1,
        },
      ],
    });
    expect(() => ordersController.invoice(insufficient.id)).toThrow(
      'Insufficient stock for product 1',
    );
  });
});
