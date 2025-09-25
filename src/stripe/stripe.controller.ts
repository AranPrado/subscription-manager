// /*
// https://docs.nestjs.com/controllers#controllers
// */

// import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
// import { StripeService } from './stripe.service';
// import { ApiBearerAuth } from '@nestjs/swagger';
// import { AuthGuard } from '@nestjs/passport';
// import { CreateCustomerExistsDto } from './dto/createCustomerExists';

// @Controller()
// export class StripeController {
//   constructor(private readonly stripeService: StripeService) {}

//   @Post('createCustomerExists')
//   @ApiBearerAuth()
//   @UseGuards(AuthGuard('jwt'))
//   async createCustomerExists(
//     @Body() createCustomerExistsDto: CreateCustomerExistsDto,
//   ) {
//     return await this.stripeService.createCustomerExists(
//       createCustomerExistsDto,
//     );
//   }

//   @Get('getCustomerAll')
//   @ApiBearerAuth()
//   @UseGuards(AuthGuard('jwt'))
//   async getCustomerAll() {
//     return await this.stripeService.getCustomerAll();
//   }
// }
