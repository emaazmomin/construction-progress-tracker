import { useEffect, useState } from "react";
import "./App.css";
import LandingPage from "./LandingPage";
import { AppContext } from "./Context";
import type { Floor } from "./Interface/layoutInterface";
import { layoutData } from "./Helper/data";

function App() {
  const [update, setUpdate] = useState(false);
  const [layout, setLayout] = useState<Floor[]>([]);
  const [originalData, setOriginalData] = useState<Floor[]>([]);

  useEffect(() => {
    if (layoutData) {
      const data = JSON.parse(JSON.stringify(layoutData));
      setLayout(data);
      setOriginalData(data);
    }
  }, [layoutData]);

  return (
    <AppContext.Provider
      value={{
        update,
        setUpdate,
        layout,
        setLayout,
        originalData,
        setOriginalData,
      }}
    >
      <LandingPage />
    </AppContext.Provider>
  );
}

export default App;
