import { createContext, useContext, useReducer } from "react";
import { TabTemplateStruct } from "../Models/model";
const initialState = {
  isLoading: false,
  currentPage: import.meta.env.PROD === false ? "closeCaption" : "init",
  User: { FirstName: "", LastName: "", Permissions: null },
};
const FullContext = createContext();
//State updater
function reducer(state, action) {
  switch (action.type) {
    case "setIsLoading":
      return { ...state, isLoading: action.payload };

    case "setCurrentPage":
      return { ...state, currentPage: action.payload };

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

  return (
    <FullContext.Provider
      value={{
        state,
        dispatch,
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
