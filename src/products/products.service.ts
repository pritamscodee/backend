import { BadRequestException, Inject, Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { Products, Inventory, Seller, Category } from '../db/schema.js';
import type { Products as ProductBody } from '../types/alltypes.js';

@Injectable()
export class ProductsService {
  constructor(@Inject('DRIZZLE') private db: any) { }

  // ── helpers ──────────────────────────────────────────────────────────────

  private async findProduct(id: number) {
    const [product] = await this.db
      .select()
      .from(Products)
      .where(eq(Products.id, id));
    return product;
  }

  // ── create ───────────────────────────────────────────────────────────────

  async CreateProduct(body: ProductBody) {
    // verify seller exists
    const [seller] = await this.db
      .select()
      .from(Seller)
      .where(eq(Seller.id, body.seller_id));

    if (!seller) {
      return { success: false, message: `Seller ${body.seller_id} not found!` };
    }

    // verify inventory exists
    const [inventory] = await this.db
      .select()
      .from(Inventory)
      .where(eq(Inventory.id, body.inventory_id));

    if (!inventory) {
      return {
        success: false,
        message: `Inventory ${body.inventory_id} not found!`,
      };
    }

    if (!body.img_url) {
      throw new BadRequestException('img url is missing or undefined ')

    }

    const [createdCategory] = await this.db
      .insert(Category)
      .values({
        categoryType: body.category_type,
      })
      .returning({ id: Category.id });

    const categoryId = createdCategory.id;


    try {
      const [created] = await this.db
        .insert(Products)
        .values({
          sellerId: body.seller_id,
          inventoryId: body.inventory_id,
          name: body.name,
          stock: body.stock,
          imgUrl: body.img_url,
          categoryId: categoryId,
          price: body.price,
          ingredients: body.ingredients,
          volume: body.volume,
        })
        .returning();

      return {
        success: true,
        message: 'Product created successfully!',
        data: created,
      };
    } catch (error: any) {
      return {
        success: false,
        message: error.cause?.message ?? error.message,
        detail: error.cause?.detail,
      };
    }
  }

  // ── get all ──────────────────────────────────────────────────────────────

  async GetAllProducts() {
    try {
      const products = await this.db.select().from(Products);

      return { success: true, data: products };
    } catch (error: any) {
      return {
        success: false,
        message: 'Error fetching products!',
        error,
      };
    }
  }

  // ── update ───────────────────────────────────────────────────────────────

  async UpdateProduct(id: number, body: Partial<ProductBody>) {
    try {
      const existing = await this.findProduct(id);

      if (!existing) {
        return { success: false, message: `Product ${id} not found!` };

      }

      const [createdCategory] = await this.db
        .insert(Category)
        .values({
          categoryType: body.category_type,
        })
        .returning({ id: Category.id });

      const categoryId = createdCategory.id;


      const [updated] = await this.db
        .update(Products)
        .set({
          ...(body.name && { name: body.name }),
          ...(body.stock !== undefined && { stock: body.stock }),
          ...(body.img_url && { imgUrl: body.img_url }),
          ...(categoryId !== undefined && { categoryId: categoryId }),
          ...(body.price && { price: body.price }),
          ...(body.ingredients && { ingredients: body.ingredients }),
          ...(body.volume && { volume: body.volume }),
        })
        .where(eq(Products.id, id))
        .returning();

      return {
        success: true,
        message: 'Product updated successfully!',
        data: updated,
      };
    } catch (error: any) {
      return {
        success: false,
        message: 'Error updating product!',
        error,
      };
    }
  }

  // ── delete ───────────────────────────────────────────────────────────────

  async DeleteProduct(id: number) {
    try {
      const existing = await this.findProduct(id);

      if (!existing) {
        return { success: false, message: `Product ${id} not found!` };
      }

      const [deleted] = await this.db
        .delete(Products)
        .where(eq(Products.id, id))
        .returning();

      return {
        success: true,
        message: 'Product deleted successfully!',
        data: deleted,
      };
    } catch (error: any) {
      return {
        success: false,
        message: 'Error deleting product!',
        error,
      };
    }
  }
}
