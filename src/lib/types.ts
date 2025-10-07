export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  imageHint: string;
  isService?: boolean;
};

export type User = {
  id: string;
  name: string;
  email: string;
  isAdmin: boolean;
};
