import { use, createContext } from "react";

interface TemplateContextType {
  template: {
    name: string;
  };
  setTemplate: React.Dispatch<
    React.SetStateAction<{
      name: string;
    }>
  >;
}

export const TemplateContext = createContext<TemplateContextType | undefined>(
  undefined
);

export const useTemplate = () => {
  const context = use(TemplateContext);
  if (!context) {
    throw new Error("useTemplate must be used within a TemplateProvider");
  }
  return context;
};
