/* eslint-disable react-hooks/exhaustive-deps */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

type ComponentsName = "header" | "homeCarousel";

interface ComponentsVisibleInUIContextValues {
  componentsVisibleInUI: Partial<Record<ComponentsName, boolean>>;
  unsubscribeComponent: (componentName: ComponentsName) => void;
  subscribeComponent: (
    componentName: ComponentsName,
    isVisible: boolean
  ) => void;
  changeComponentVisibility: (
    componentName: ComponentsName,
    isVisible: boolean
  ) => void;
}

interface ComponentsVisibleInUIProviderProps {
  children: React.ReactNode;
}

interface UseComponentsVisibleInUI {
  componentName: ComponentsName;
  componentVisibility: boolean;
}

const CONTEXT_DEFAULT_VALUE = {
  componentsVisibleInUI: {},
  subscribeComponent: () => null,
  unsubscribeComponent: () => null,
  changeComponentVisibility: () => null,
} as ComponentsVisibleInUIContextValues;

const ComponentsVisibleInUIContext =
  createContext<ComponentsVisibleInUIContextValues>(CONTEXT_DEFAULT_VALUE);

export const useComponentsVisibleInUI = (
  componentToObserve?: UseComponentsVisibleInUI
) => {
  const {
    subscribeComponent,
    unsubscribeComponent,
    componentsVisibleInUI,
    changeComponentVisibility,
  } = useContext(ComponentsVisibleInUIContext);

  useEffect(() => {
    if (!componentToObserve) return;

    subscribeComponent(
      componentToObserve.componentName,
      componentToObserve.componentVisibility
    );

    return () => unsubscribeComponent(componentToObserve.componentName);
  }, [subscribeComponent, unsubscribeComponent]);

  useEffect(() => {
    if (!componentToObserve) return;

    const currentVisibilityInContext =
      componentsVisibleInUI[componentToObserve.componentName];

    if (currentVisibilityInContext === componentToObserve.componentVisibility)
      return;

    changeComponentVisibility(
      componentToObserve.componentName,
      componentToObserve.componentVisibility
    );
  }, [changeComponentVisibility, componentToObserve]);

  return componentsVisibleInUI;
};

const ComponentsVisibleInUIProvider = ({
  children,
}: ComponentsVisibleInUIProviderProps) => {
  const [componentsVisibleInUI, setComponentsVisibleInUI] = useState<
    ComponentsVisibleInUIContextValues["componentsVisibleInUI"]
  >({});

  const subscribeComponent = useCallback(
    (componentName: string, isVisible: boolean) =>
      setComponentsVisibleInUI((state) => ({
        ...state,
        [componentName]: isVisible,
      })),
    []
  );

  const unsubscribeComponent = useCallback(
    (componentName: string) =>
      setComponentsVisibleInUI((state) => {
        delete state[componentName];

        return state;
      }),
    []
  );

  const changeComponentVisibility = useCallback(
    (componentName: string, isVisible: boolean) =>
      setComponentsVisibleInUI((state) => {
        return { ...state, [componentName]: isVisible };
      }),
    []
  );

  return (
    <ComponentsVisibleInUIContext.Provider
      value={{
        componentsVisibleInUI,
        subscribeComponent,
        unsubscribeComponent,
        changeComponentVisibility,
      }}
    >
      {children}
    </ComponentsVisibleInUIContext.Provider>
  );
};

export default ComponentsVisibleInUIProvider;
