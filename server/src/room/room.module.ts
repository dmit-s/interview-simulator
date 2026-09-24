import { Module } from '@nestjs/common';
import { RoomGateway } from './room.gateway.js';
import { RoomStoreService } from './room-store.service.js';

@Module({
  providers: [RoomGateway, RoomStoreService],
  exports: [RoomStoreService],
})
export class RoomModule {}
