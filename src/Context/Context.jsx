import { createContext, useContext, useReducer } from "react";
import { TabTemplateStruct } from "../Models/model";
const initialState = {
  isLoading: false,
  currentPage: import.meta.env.PROD === false ? "closeCaption" : "init",
  Tabs: {
    0: { path: "/", label: "Home", cached: true, data: null },
    1: { path: "admin", label: "Admin", cached: false, data: null },
    TabOrder: [0, 1],
    CurrentTab: 0,
  },
};
const FullContext = createContext();
//State updater
function reducer(state, action) {
  switch (action.type) {
    case "setIsLoading":
      return { ...state, isLoading: action.payload };

    case "setCurrentPage":
      return { ...state, currentPage: action.payload };

    case "setTabs":
      return { ...state, Tabs: { ...state.Tabs, ...action.payload } };

    case "setCurrentTab":
      return { ...state, Tabs: { ...state.Tabs, CurrentTab: action.payload } };

    case "setTabOrder":
      return { ...state, Tabs: { ...state.Tabs, TabOrder: action.payload } };

    default:
      console.error(`Invalid Reducer Action Type: ${action.type}`);
      return state;
  }
}
export function FullContextProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  async function postConfig() {
    model.postConfig(state.GoWebSocket, state.Settings.config);
  }

  function addNewTab(path = "", label = "", cached = false, data = null) {
    let newTab = {
      path: path,
      label: label,
      cached: cached,
      data: data,
    };

    let tabNumbaz = Object.keys(state.Tabs).filter((el) => {
      if (Number.isNaN(parseInt(el)) === false) {
        return el;
      }
    });
    tabNumbaz =
      parseInt(
        tabNumbaz.sort((a, b) => {
          return b - a;
        })[0],
      ) + 1;

    console.log({ tabNumbaz });
  }

  return (
    <FullContext.Provider
      value={{
        state,
        dispatch,
        addNewTab,
      }}
    >
      {children}
    </FullContext.Provider>
  );
}
//Context useContext
export default function useFullContext() {
  const context = useContext(FullContext);
  if (context === undefined) {
    throw new Error("Full Context was used outside of the FullContextProvider");
  }
  return context;
}
