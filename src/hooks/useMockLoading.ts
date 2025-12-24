import { useCallback, useState } from "react";

type Fn<T> = (data: any) => Promise<T>;

const useMockLoading = <T>(asyncFunction: Fn<T>): [boolean, Fn<T>] => {
  const [isLoading, setIsLoading] = useState(false);

  const handleAsyncFunction = useCallback(
    async (data: any) => {
      setIsLoading(true);

      try {
        return await asyncFunction(data);
      } finally {
        setIsLoading(false);
      }
    },
    [asyncFunction]
  );

  return [isLoading, handleAsyncFunction];
};

export default useMockLoading;
