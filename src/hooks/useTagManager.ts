import { useEffect } from "react";
import TagManager from "react-gtm-module";

const tagManagerConfig = {
  gtmId: process.env.NEXT_PUBLIC_GTM_ID as string,
};

const useTagManager = () => {
  useEffect(() => {
    TagManager.initialize(tagManagerConfig);
  }, []);
};

export default useTagManager;
