export type Category = {
  id: number;
  slug: string;
  name: string;
  productCount: number;
};

export type CategoriesResponse = {
  items: Category[];
};
