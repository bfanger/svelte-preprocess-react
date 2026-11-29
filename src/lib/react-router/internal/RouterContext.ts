import * as React from "react";
import type { Params, PageURL } from "../types";

export type RouterContextType = {
  url: PageURL;
  params: Params;
  goto(url: string, opts?: { replaceState?: boolean }): void | Promise<void>;
};
const RouterContext = React.createContext<RouterContextType | undefined>(
  undefined,
);
export default RouterContext;
