import { Module } from '@nestjs/common';
import { RoomModule } from '../room/room.module.js';
import { ChatGateway } from './chat.gateway.js';

@Module({
  imports: [RoomModule],
  providers: [ChatGateway],
})
export class ChatModule {}
