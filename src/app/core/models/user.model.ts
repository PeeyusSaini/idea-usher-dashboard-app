export interface User {
  id: number;
  name: string;
  email: string;
  username: string;
  phone:string;
  website: string;
  address: {
    street: string;
    city: string;
  };
  company: {
    name: string;
  };
}
