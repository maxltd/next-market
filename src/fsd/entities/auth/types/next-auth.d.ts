import { DefaultSession } from 'next-auth';
import { JWT as JWTBase } from 'next-auth/jwt';

declare module 'next-auth' {
  interface User extends DefaultSession['user'] {
    access: string;
    id: string;
    refresh: string;
  }

  interface Session {
    access: string;
    refresh: string;
    user: {
      email: string | null;
      id: string;
      image: string | null;
      name: string | null;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends JWTBase {
    access: string;
    refresh: string;
  }
}
