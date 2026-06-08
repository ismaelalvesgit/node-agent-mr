import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';
import { Order } from 'src/orders/entities/order.entity';

describe('OrderController (e2e)', () => {
  let app: INestApplication<App>;
  let order: Order;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
    const response = await request(app.getHttpServer())
      .post('/orders')
      .send({
        items: [
          {
            productId: 'product-1',
            quantity: 2,
            stock: 5,
            price: 10.99,
          },
        ],
      });
    order = response.body as Order;
  });

  it('/orders (POST)', () => {
    return request(app.getHttpServer())
      .post('/orders')
      .send({
        items: [
          {
            productId: 'product-1',
            quantity: 2,
            stock: 5,
            price: 10.99,
          },
        ],
      })
      .expect(201)
      .expect((res: { body: Order }) => {
        expect(res.body.id).toBeDefined();
        expect(res.body.status).toBe('PENDING');
        expect(res.body.items).toHaveLength(1);
      });
  });

  it('/orders/stock (PATCH)', () => {
    return request(app.getHttpServer())
      .patch('/orders/stock')
      .send({
        productId: 'product-1',
        stock: 20,
      })
      .expect(200)
      .expect((res: { body: Order[] }) => {
        expect(res.body[0].id).toBeDefined();
        expect(res.body[0].status).toBe('PENDING');
        expect(res.body[0].items).toHaveLength(1);
      });
  });

  it('/orders (GET)', () => {
    return request(app.getHttpServer())
      .get(`/orders/${order.id}`)
      .expect(200)
      .expect((res: { body: Order }) => {
        expect(res.body.id).toBeDefined();
        expect(res.body.status).toBe('PENDING');
        expect(res.body.items).toHaveLength(1);
      });
  });

  it('/orders (PATCH)', () => {
    return request(app.getHttpServer())
      .patch(`/orders/${order.id}/cancel`)
      .expect(200)
      .expect((res: { body: Order }) => {
        expect(res.body.id).toBeDefined();
        expect(res.body.status).toBe('CANCELED');
        expect(res.body.items).toHaveLength(1);
      });
  });

  it('/orders (PATCH)', () => {
    return request(app.getHttpServer())
      .patch(`/orders/${order.id}/invoice`)
      .expect(200)
      .expect(
        (res: {
          body: { orderId: string; total: number; freeShipping: boolean };
        }) => {
          expect(res.body.orderId).toBeDefined();
          expect(res.body.total).toBeDefined();
          expect(res.body.freeShipping).toBe(false);
        },
      );
  });
});
