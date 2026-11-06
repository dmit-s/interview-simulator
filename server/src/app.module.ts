import { Module } from '@nestjs/common';
import { RoomModule } from './room/room.module.js';
import { SignalingModule } from './signaling/signaling.module.js';
import { ChatModule } from './chat/chat.module.js';
import { SyncModule } from './sync/sync.module.js';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      expandVariables: true,
    }),
    RoomModule,
    ChatModule,
    SignalingModule,
    SyncModule,
  ],
})
export class AppModule {}
