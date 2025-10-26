import { createContext } from "react";
import type { Floor } from "./Interface/layoutInterface";

interface AppContextType {
  update: boolean;
  setUpdate: React.Dispatch<React.SetStateAction<boolean>>;
  layout: Floor[];
  setLayout: React.Dispatch<React.SetStateAction<Floor[]>>;
  originalData: Floor[];
  setOriginalData: React.Dispatch<React.SetStateAction<Floor[]>>;
}
export const AppContext = createContext<AppContextType>({
  update: false,
  setUpdate: () => {},
  layout: [],
  setLayout: () => {},
  originalData: [],
  setOriginalData: () => {},
});

// export const AppContext = createContext<AppContextType | undefined>(undefined);
