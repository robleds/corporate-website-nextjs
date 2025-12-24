import { useEffect, useRef, useReducer } from "react";

const useTimeout = (callback: () => any, delay: number) => {
  const savedCallback = useRef(callback);

  const [restartTimeout, dispatchRestartTimeout] = useReducer(
    (state) => !state,
    false
  );

  useEffect(() => {
    savedCallback.current = callback;
  }, [callback]);

  useEffect(() => {
    const id = setTimeout(savedCallback.current, delay);

    return () => clearTimeout(id);
  }, [delay, restartTimeout]);

  return { dispatchRestartTimeout };
};

export default useTimeout;
