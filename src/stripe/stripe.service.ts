// /*
// https://docs.nestjs.com/providers#services
// */

// import { Injectable } from '@nestjs/common';
// import { UsersService } from 'src/users/users.service';
// import Stripe from 'stripe';
// import { CreateCustomerExistsDto } from './dto/createCustomerExists';

// @Injectable()
// export class StripeService {
//   private stripe: Stripe;

//   constructor(private readonly userService: UsersService) {
//     this.stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string);
//   }

//   async createCustomerExists(
//     createCustomerExistsDto: CreateCustomerExistsDto,
//   ): Promise<Stripe.Response<Stripe.Customer>> {
//     if (!createCustomerExistsDto.id) {
//       throw new Error('O ID do usuário é obrigatório.');
//     }

//     const user = await this.userService.findOne(createCustomerExistsDto.id);
//     if (!user) {
//       throw new Error('Usuário nao encontrado.');
//     }

//     const customer = await this.stripe.customers.create({
//       name: user.name,
//       email: user.email,
//     });

//     return customer;
//   }

//   async getCustomerAll(): Promise<Stripe.ApiList<Stripe.Customer>> {
//     return await this.stripe.customers.list();
//   }
// }
