import { Body, Controller, Delete, Get, Patch, Post } from '@nestjs/common';
import type { InventoryBody } from 'src/types/alltypes';
import { InventoryService } from './inventory.service';

@Controller('inventory')
export class InventoryController {



  constructor(private readonly inventoryService: InventoryService) { }

  @Post('/create')
  async createInventory(@Body() body: InventoryBody,) {
    return await this.inventoryService.CreateInventory(
      body,
    );
  }
  // UPDATE INVENTORY
  @Patch('/update')
  async UpdateInventory(@Body() body: InventoryBody,) {
    return await this.inventoryService.UpdateInventory(
      body,
    );
  }

//Getting all inventory
  @Get('/get') async GetInvetory() {
    return await this.inventoryService.GetInventory(

    );
  }

  // DELETE INVENTORY
  @Delete('/del')async DeleteInventory(@Body() body: InventoryBody,) {
    return await this.inventoryService.DeleteInventory(
      body,
    );
  }

}
