import { useCallback, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import {
  AuthMenuContext,
  type AuthMenuRequest,
} from '../context/authMenuContext';

type AuthMenuProviderProps = {
  children: ReactNode;
};

/**
 * Owns transient requests to open a specific auth-menu view.
 */
export function AuthMenuProvider({ children }: AuthMenuProviderProps) {
  const [menuRequest, setMenuRequest] = useState<AuthMenuRequest | null>(null);
  const nextRequestId = useRef(0);

  const clearMenuRequest = useCallback(() => {
    setMenuRequest(null);
  }, []);

  const openMenu = useCallback((mode: AuthMenuRequest['mode']) => {
    nextRequestId.current += 1;
    setMenuRequest({
      id: nextRequestId.current,
      mode,
    });
  }, []);

  const value = useMemo(
    () => ({
      clearMenuRequest,
      menuRequest,
      openSignInMenu: () => openMenu('signIn'),
      openSignUpMenu: () => openMenu('signUp'),
    }),
    [clearMenuRequest, menuRequest, openMenu],
  );

  return (
    <AuthMenuContext.Provider value={value}>
      {children}
    </AuthMenuContext.Provider>
  );
}
