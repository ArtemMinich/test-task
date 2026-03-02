export interface Product {
  id?: number;
  name: string;
  description: string;
  price: number;
  quantity: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface UserInfo {
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  roles: string[];
}
