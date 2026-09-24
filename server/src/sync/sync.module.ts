import { Module } from '@nestjs/common';
import { RoomModule } from '../room/room.module.js';
import { SyncGateway } from './sync.gateway.js';

@Module({
  imports: [RoomModule],
  providers: [SyncGateway],
})
export class SyncModule {}
