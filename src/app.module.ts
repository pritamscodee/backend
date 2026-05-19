import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { AuthModule } from 'auth/auth.module';
import { ConfigModule } from '@nestjs/config';
import { DbModule } from './db/db.module';
import { InventoryController } from './inventory/inventory.controller';
import { InventoryService } from './inventory/inventory.service';
import { InventoryModule } from './inventory/inventory.module';


@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }),DbModule,AuthModule, InventoryModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
