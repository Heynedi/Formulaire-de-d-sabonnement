import { TemplateProvider } from "./template.provider";

function AppWrapper({ children }: { children: React.ReactNode }) {
  return <TemplateProvider>{children}</TemplateProvider>;
}

export default AppWrapper;
