import nextAuth, { AuthOptions } from 'next-auth';
import credentialsProvider from 'next-auth/providers/credentials';

import { TAuthJwtResponse } from '@/fsd/entities/auth/types/types';
import { BASE_API_URL } from '@/fsd/shared/configs/domains';
import { parseToken } from '@/fsd/shared/helpers/jwt';
import { TApiSuccessResponse } from '@/fsd/shared/types/http';

interface IExternalAccessTokenPayload {
  email: string;
  iat: number;
  sub: string;
}

const AUTH_SECRET = process.env.AUTH_SECRET;

export const authOptions: AuthOptions = {
  debug: false,

  providers: [
    credentialsProvider({
      id: 'login',

      credentials: {
        email: {},
        password: {}
      },

      async authorize(credentials) {
        if (credentials && 'token' in credentials) {
          const token = credentials.token as string;

          try {
            const payload = parseToken<IExternalAccessTokenPayload>(token);

            if (payload.sub && payload.email) {
              return {
                id: payload.sub,
                access: token,
                refresh: '---'
              };
            }
          } catch (e) {
            console.error(e);
          }

          return null;
        }

        const res = await fetch(`${BASE_API_URL}/auth/sign-in`, {
          method: 'POST',
          body: JSON.stringify(credentials),
          headers: { 'Content-Type': 'application/json' }
        });

        if (!res.ok || (res.status !== 200 && res.status !== 201)) {
          return null;
        }

        const body = (await res.json()) as TApiSuccessResponse<TAuthJwtResponse>;

        if (body.data?.accessToken) {
          const payload = parseToken<IExternalAccessTokenPayload>(body.data.accessToken);

          if (payload.sub) {
            return {
              id: `${payload.sub}`,
              refresh: body.data.refreshToken || '---',
              access: body.data.accessToken
            };
          }
        }

        return null;
      }
    })
  ],

  callbacks: {
    async signIn(args) {
      return Boolean(args.user.id);
    },

    session({ session, token }) {
      session.user.id = token.sub || '';
      session.user.name = null;
      session.user.email = null;
      session.user.image = null;
      session.access = token.access;
      session.refresh = token.refresh;

      return session;
    },

    jwt({ token, user }) {
      if (user?.refresh && user?.access) {
        token.sub = user.id;
        token.access = user.access;
        token.refresh = user.refresh;
      }

      return token;
    }
  },

  secret: AUTH_SECRET
};

export default nextAuth(authOptions);
