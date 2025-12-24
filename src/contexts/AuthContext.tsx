import { useRouter } from "next/router";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useCookies } from "react-cookie";

import * as usersRepository from "services/api/modules/users/usersRepository";
import {
  LoginData,
  LoginResponse,
} from "services/api/modules/users/usersTypes";

import useToast from "hooks/useToast";

interface User extends LoginResponse {
  document: string; //estamos usando o document aqui para poder verificar caso o user troque manualmente nos cookies
}

interface AuthContextValue {
  isLogged: boolean;
  user: User | null;
  handleLogout: () => Promise<void>;
  handleLogin: (loginData: LoginData) => Promise<boolean>;
}

interface AuthProviderProps {
  children: JSX.Element;
}

const AuthContext = createContext({} as AuthContextValue);

export const useAuth = () => useContext(AuthContext);

const AuthProvider = ({ children }: AuthProviderProps) => {
  const toast = useToast({
    status: "info",
    title: "Opss...",
    description: "Olá, você não é cliente ainda…",
  });
  const router = useRouter();

  const [cookies, setCookies, removeCookies] = useCookies(["user"]);

  const [user, setUser] = useState<User | null>(null);

  const isLogged = !!user;

  const handleLogin = useCallback(
    async (loginData: LoginData) => {
      const res = await usersRepository.login(loginData);

      if (!res.ok) {
        toast();
        return false;
      }

      const data: LoginResponse = await res.json();

      const userInformations = { ...data, document: loginData.document };

      setUser(userInformations);
      setCookies("user", userInformations);

      router.push("/cliente");

      return true;
    },
    [toast, router, setCookies]
  );

  const handleLogout = useCallback(async () => {
    setUser(null);

    removeCookies("user");

    router.push("/");
  }, [removeCookies, router]);

  useEffect(() => {
    (async () => {
      const { user: userInCookies } = cookies;

      if (!userInCookies) return;

      const res = await usersRepository.login({
        document: userInCookies.document,
      });

      if (!res.ok) {
        removeCookies("user");
        return;
      }

      const data: LoginResponse = await res.json();

      const userInformations = { ...data, document: userInCookies.document };

      setUser(userInformations);
      setCookies("user", userInformations);
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AuthContext.Provider value={{ handleLogout, handleLogin, user, isLogged }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
