import {
    pgTable,
    serial,
    varchar,
    integer,
    numeric,
    pgEnum,
    uuid,
    timestamp,
    text,
    index,
} from "drizzle-orm/pg-core";

// -----------------------------------------------------
// ENUM
// -----------------------------------------------------

export const roleEnum = pgEnum("role", ["seller", "buyer"]);
export const categoryEnum = pgEnum("product_category", ["S", "M", "L"]);

// -----------------------------------------------------
// USERS
// -----------------------------------------------------

export const users = pgTable("users", {
    id: uuid("id").defaultRandom().primaryKey(),
    fullName: varchar("full_name", { length: 255 }).notNull(),
    email: varchar("email", { length: 255 }).unique().notNull(),
    password: varchar("password", { length: 255 }).notNull(),
    role: roleEnum("role").notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// -----------------------------------------------------
// BUYER
// -----------------------------------------------------

export const Buyer = pgTable("buyer", {
    id: serial("id").primaryKey(),
    userId: uuid("user_id").references(() => users.id),
    fullName: varchar("full_name", { length: 255 }).notNull(),
    email: varchar("email", { length: 255 }).unique().notNull(),
    city: varchar("city", { length: 255 }),
    favSmoothy: varchar("fav_smoothy", { length: 255 }),
});

// -----------------------------------------------------
// SELLER (FIXED)
// -----------------------------------------------------

export const Seller = pgTable(
    "seller",
    {
        id: varchar("seller_id", { length: 255 }).primaryKey(),
        userId: uuid("user_id").references(() => users.id),

        fullName: varchar("full_name", { length: 255 }).notNull(),
        email: varchar("email", { length: 255 }).unique().notNull(),
    },
    (table) => ({
        sellerIdIndex: index("seller_id_index").on(table.id),
    })
);

// -----------------------------------------------------
// CATEGORY
// -----------------------------------------------------

export const Category = pgTable("category", {
    id: serial("id").primaryKey(),
    categoryType: categoryEnum("category").notNull(),
});

// -----------------------------------------------------
// PRODUCTS (FIXED FK TYPE)
// -----------------------------------------------------

export const Products = pgTable("products", {
    id: serial("id").primaryKey(),

    sellerId: varchar("seller_id", { length: 255 }).references(
        () => Seller.id
    ), // FIXED TYPE

    name: varchar("name", { length: 255 }).notNull(),
    stock: integer("stock").notNull(),
    imgUrl: text("img_url").notNull(),

    categoryId: integer("category_id").references(() => Category.id),

    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
    ingredients: text("ingredients").notNull(),
    volume: varchar("volume", { length: 100 }).notNull(),

    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// -----------------------------------------------------
// CART
// -----------------------------------------------------

export const Cart = pgTable("cart", {
    id: serial("id").primaryKey(),
    userId: uuid("user_id").references(() => users.id),
    cartName: varchar("cart_name", { length: 255 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// -----------------------------------------------------
// CART ITEMS
// -----------------------------------------------------

export const CartItems = pgTable("cart_items", {
    id: serial("id").primaryKey(),
    cartId: integer("cart_id").references(() => Cart.id),
    productId: integer("product_id").references(() => Products.id),
    quantity: integer("quantity").notNull(),
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// -----------------------------------------------------
// ORDERS
// -----------------------------------------------------

export const Orders = pgTable("orders", {
    id: serial("id").primaryKey(),
    buyerId: integer("buyer_id").references(() => Buyer.id),
    totalPrice: numeric("total_price", { precision: 10, scale: 2 }).notNull(),
    status: varchar("status", { length: 50 }).default("pending"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
});

// -----------------------------------------------------
// ORDER ITEMS
// -----------------------------------------------------

export const OrderItems = pgTable("order_items", {
    id: serial("id").primaryKey(),
    orderId: integer("order_id").references(() => Orders.id),
    productId: integer("product_id").references(() => Products.id),
    quantity: integer("quantity").notNull(),
    price: numeric("price", { precision: 10, scale: 2 }).notNull(),
});

// -----------------------------------------------------
// INVENTORY (FIXED TABLE NAME + CLEAN)
// -----------------------------------------------------

export const Inventory = pgTable("inventory", {
    id: uuid("id").defaultRandom().primaryKey(),
    sellerId: varchar("seller_id", { length: 255 }).references(() => Seller.id),
    name: varchar("name", { length: 255 }).notNull(),
    totalProducts: integer("total_products").notNull().default(0),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
});