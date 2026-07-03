export interface User {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  image: string;
  accessToken: string;
}

export interface RegisteredUser {
  id: number;
  username: string;
  password: string;
  email: string;
  firstName: string;
  lastName: string;
}
