import { signIn as nextAuthSignIn } from 'next-auth/react';
import { useCallback, useMemo, useRef, useState } from 'react';

import { getSyntheticError } from '@/fsd/shared/helpers/errors';

interface ISignInPayload {
  email: string;
  password: string;
  remember: boolean;
}

export const useSignIn = () => {
  const [fetching, setFetching] = useState(false);

  const fetchingRef = useRef(false);

  const signIn = useCallback(async (payload: ISignInPayload) => {
    if (fetchingRef.current) {
      return null;
    }

    fetchingRef.current = true;

    setFetching(true);

    const result = await nextAuthSignIn('login', {
      email: payload.email,
      password: payload.password,
      remember: payload.remember,
      redirect: false
    });

    fetchingRef.current = false;

    setFetching(false);

    return {
      error: result?.ok
        ? null
        : getSyntheticError('Unauthorized', 401, {
            email: 'Неправильный E-mail или пароль'
          })
    };
  }, []);

  return useMemo(() => ({ fetching, signIn }), [fetching, signIn]);
};
