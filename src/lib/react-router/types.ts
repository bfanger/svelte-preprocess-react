export type Location = {
  pathname: string;
  search: string;
  hash: string;
};

export type PageURL = Readonly<
  Omit<URL, "searchParams"> & {
    searchParams: Omit<URLSearchParams, "append" | "delete" | "set" | "sort">;
  }
>;

export type Params = Record<string, string>;

export type RouteCondition = { isActive: boolean };

export type To = string | Location;
