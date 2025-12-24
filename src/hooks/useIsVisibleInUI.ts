import { MutableRefObject, useEffect, useRef, useState } from "react";

const useIsVisibleInUI = (ref: MutableRefObject<any>) => {
  const observerRef = useRef<IntersectionObserver | null>(null);

  const [isVisible, setIntersecting] = useState(false);

  useEffect(() => {
    observerRef.current = new IntersectionObserver(([entry]) =>
      setIntersecting(entry.isIntersecting)
    );
  }, []);

  useEffect(() => {
    observerRef.current?.observe(ref.current);

    return () => {
      observerRef.current?.disconnect();
    };
  }, []);

  return isVisible;
};

export default useIsVisibleInUI;
