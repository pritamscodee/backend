export interface InventoryBody {
  seller_id: string;
  name: string;
  TotalProducts: number;
}
type Ingredient = {
  name: string;
  quantity: string;
};
export interface Products {
  seller_id: string;
  inventory_id: string;
  name: string;
  stock: number;
  img_url: string;
  category_type: 'S' | 'M' | 'L',
  price: string;
  ingredients: Ingredient[];
  volume: string;
}
