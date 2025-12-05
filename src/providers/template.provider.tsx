import { useState, useMemo } from "react";
import { TemplateContext } from "./useTemplate";

export function TemplateProvider({ children }: { children: React.ReactNode }) {
  // Initialize template state
  const [template, setTemplate] = useState({
    name: "",
  });

  // Provide the template state and setter function to context consumers
  const value = useMemo(
    () => ({ template, setTemplate }),
    [template, setTemplate]
  );

  // Render the context provider with children
  return <TemplateContext value={value}>{children}</TemplateContext>;
}
