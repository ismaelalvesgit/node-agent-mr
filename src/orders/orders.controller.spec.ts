import { Test, TestingModule } from '@nestjs/testing';
import { OrdersController } from './orders.controller';
import { OrdersService } from './orders.service';
import { OrderStatus } from './entities/order.entity';

describe('OrdersController', () => {
  let ordersController: OrdersController;

  beforeEach(async () => {
    const app: TestingModule = await Test.createTestingModule({
      controllers: [OrdersController],
      providers: [OrdersService],
    }).compile();

    ordersController = app.get<OrdersController>(OrdersController);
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
    const order = ordersController.create({
      items: [
        {
          price: 10,
          quantity: 1,
          productId: '1',
          stock: 10,
        },
      ],
    });
    expect(ordersController.findOne(order.id)).toBe(order);
  });

  it('should cancel order', () => {
    const order = ordersController.create({
      items: [
        {
          price: 10,
          quantity: 1,
          productId: '1',
          stock: 10,
        },
      ],
    });
    expect(ordersController.cancel(order.id).status).toBe(OrderStatus.CANCELED);
  });

  it('should generate invoice for order', () => {
    const order = ordersController.create({
      items: [
        {
          price: 10,
          quantity: 1,
          productId: '1',
          stock: 10,
        },
      ],
    });
    expect(ordersController.invoice(order.id).freeShipping).toBe(false);
  });

  it('should error when generating invoice for Canceled order', () => {
    const order = ordersController.create({
      items: [
        {
          price: 10,
          quantity: 1,
          productId: '1',
          stock: 10,
        },
      ],
    });
    ordersController.cancel(order.id);
    expect(() => ordersController.invoice(order.id)).toThrow(
      'Canceled order cannot be invoiced',
    );
  });

  it('should error when generating invoice for already invoiced order', () => {
    const order = ordersController.create({
      items: [
        {
          price: 10,
          quantity: 1,
          productId: '1',
          stock: 10,
        },
      ],
    });
    ordersController.invoice(order.id);
    expect(() => ordersController.invoice(order.id)).toThrow(
      'Order already invoiced',
    );
  });

  it('should error when generating invoice for not itens in order', () => {
    const order = ordersController.create({
      items: [],
    });
    expect(() => ordersController.invoice(order.id)).toThrow(
      'Order must contain items',
    );
  });

  it('should error when generating invoice for insufficient stock order', () => {
    const order = ordersController.create({
      items: [
        {
          price: 10,
          quantity: 12,
          productId: '1',
          stock: 10,
        },
      ],
    });
    expect(() => ordersController.invoice(order.id)).toThrow(
      'Insufficient stock for product 1',
    );
  });
});
