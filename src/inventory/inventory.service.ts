import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { eq } from 'drizzle-orm';

import { Inventory } from 'src/db/schema';
import type { InventoryBody } from 'src/types/alltypes';
import { Seller } from '../db/schema';

@Injectable()
export class InventoryService {
  constructor(
    @Inject('DRIZZLE') private db: any,
    private jwtService: JwtService,
  ) { }


  private async IsexisitngInventory(
    sellerId: InventoryBody['seller_id'],
  ) {
    const [existingInvemtory] =
      await this.db
        .select()
        .from(Inventory)
        .where(
          eq(
            Inventory.sellerId,
            sellerId,
          ),
        );

    return existingInvemtory;
  }


  async CreateInventory(
    body: InventoryBody,
  ) {

    const [isSellerId] = await this.db.select().from(Seller).where(eq(Seller.id, body.seller_id))
    if (!isSellerId) {
      return {
        message: `Seller id of req ID: ${body.seller_id} Not Found!`
      }
    }


    try {
      const existingInventory =
        await this.IsexisitngInventory(
          body.seller_id,
        );

      if (existingInventory) {
        return {
          success: false,
          message:
            'Inventory already Exists!',
        };
      }

      const [createdInventory] =
        await this.db
          .insert(Inventory)
          .values({
            name: body.name,
            totalProducts:
              body.TotalProducts,
            sellerId:
              body.seller_id,

          }).returning();





      return {
        success: true,
        message:
          'Inventory Created Successfully!',
        data: createdInventory,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.cause?.message,
        detail: error.cause?.detail,

      };
    }
  }


  async UpdateInventory(
    body: InventoryBody,
  ) {
    try {
      const existingInventory =
        await this.IsexisitngInventory(
          body.seller_id,
        );

      if (!existingInventory) {
        return {
          success: false,
          message:
            'Inventory not found!',
        };
      }

      const [updatedInventory] =
        await this.db
          .update(Inventory)
          .set({
            name: body.name,
            totalProducts:
              body.TotalProducts,
          })
          .where(
            eq(
              Inventory.sellerId,
              body.seller_id,
            ),
          )
          .returning();

      return {
        success: true,
        message:
          'Inventory Updated Successfully!',
        data: updatedInventory,
      };
    } catch (error) {
      return {
        success: false,
        message:
          'Error happened while updating inventory!',
        error,
      };
    }
  }


  async GetInventory() {
    try {
      const [inventory] =
        await this.db
          .select()
          .from(Inventory)



      if (!inventory) {
        return {
          success: false,
          message:
            'Inventory not found!',
        };
      }

      return {
        success: true,
        data: inventory,
      };
    } catch (error) {
      return {
        success: false,
        message:
          'Error happened while fetching inventory!',
        error,
      };
    }
  }


  async DeleteInventory(
    body: InventoryBody,
  ) {
    try {
      const existingInventory =
        await this.IsexisitngInventory(
          body.seller_id,
        );

      if (!existingInventory) {
        return {
          success: false,
          message:
            'Inventory not found!',
        };
      }

      const [deletedInventory] =
        await this.db
          .delete(Inventory)
          .where(
            eq(
              Inventory.sellerId,
              body.seller_id,
            ),
          )
          .returning();

      return {
        success: true,
        message:
          'Inventory Deleted Successfully!',
        data: deletedInventory,
      };
    } catch (error) {
      return {
        success: false,
        message:
          'Error happened while deleting inventory!',
        error,
      };
    }
  }


}