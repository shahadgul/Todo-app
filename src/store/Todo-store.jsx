import { createContext } from "react";
export const Todoiitems = createContext({
  Todoitem: [],
  newitems: () => {},
  deleteitem: () => {},
});
