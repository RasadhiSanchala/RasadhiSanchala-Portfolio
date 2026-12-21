import { createContext, useContext } from "react";
export const Route = createContext("/");
export const usePathname = () => useContext(Route);
export default function Link({ href, ...props }) {
  return <a {...props} href={"#" + href} />;
}
