/*
https://docs.nestjs.com/providers#services
*/

import { Injectable } from '@nestjs/common';
import Pusher from 'pusher';

@Injectable()
export class TestPusherService {
  private pusher: Pusher;

  constructor() {
    this.pusher = new Pusher({
      appId: String(process.env.PUSHER_APP_ID),
      key: String(process.env.PUSHER_KEY),
      secret: String(process.env.PUSHER_SECRET),
      cluster: String(process.env.PUSHER_CLUSTER),
      useTLS: true,
    });
  }
  async triggerEvent(channel: string, event: string, data: any) {
    return this.pusher.trigger(channel, event, data);
  }
}
