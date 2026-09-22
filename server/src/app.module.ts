import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { RoomModule } from './room/room.module.js';
import { SignalingModule } from './signaling/signaling.module.js';
import { ChatModule } from './chat/chat.module.js';

@Module({
  imports: [RoomModule, ChatModule, SignalingModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
