import { createContext, useContext, useReducer } from "react";
import useFullContext from "./Context";

const initialState = {
  isLoading: false,
  path: "",
  params: "",
};

export const NavContext = createContext();
function reducer(state, action) {
  switch (action.type) {
    case "setNavigation":
      return {
        ...state,
        path: action.payload.path,
        params: action.payload.params,
      };

    default:
      console.error(`Invalid Navigation Reducer Action Type: ${action.type}`);
      return state;
  }
}

export function NavContextProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { state: fullContextState, dispatch: fullContextDispatch } =
    useFullContext();

  /**
   * @param {URL} url
   * This function will switch to the correct tab from the url if the tab exists
   */
  async function parseURL(url) {
    const params = Object.fromEntries(new URLSearchParams(url.search));
    const path = Object.keys(params).length === 0 ? "/" : params.page;

    if (fullContextState.Tabs[fullContextState.Tabs.CurrentTab].path !== path) {
      let swapTab = Object.entries(fullContextState.Tabs)
        .map(([key, value]) => {
          if (value?.path === path) {
            return [key, value];
          }
        })
        .filter((el) => {
          if (el) {
            return el;
          }
        })[0][0];

      if (swapTab) {
        fullContextDispatch({
          type: "setCurrentTab",
          payload: parseInt(swapTab),
        });
      } else {
        fullContextDispatch({ type: "setTabs", payload: {} });
        fullContextDispatch({ type: "setTabOrder", payload: {} });
        fullContextDispatch({ type: "setCurrentTab", payload: {} });
      }

      console.log({
        currentTab: fullContextState.Tabs.CurrentTab,
        //fullContextState.Tabs[fullContextState.Tabs.CurrentTab].path,
        newestPath: path,
        swapTab,
      });
    }

    console.log({ url, path, params, fullContextState, fullContextDispatch });
    dispatch({ type: "setNavigation", payload: { path, params } });
  }

  async function navigate(page) {
    const origin = window.location.origin;
    if (page === "/") {
      window.history.pushState(null, null, `${origin}`);
      parseURL(new URL(`${origin}`));
    } else {
      window.history.pushState(null, null, `${origin}?page=${page}`);
      parseURL(new URL(`${origin}?page=${page}`));
    }
  }

  return (
    <NavContext.Provider
      value={{
        state,
        dispatch,
        parseURL,
        navigate,
      }}
    >
      {children}
    </NavContext.Provider>
  );
}
//Context useContext
export default function useNavContext() {
  const context = useContext(NavContext);
  if (context === undefined) {
    throw new Error("Full Context was used outside of the FullContextProvider");
  }
  return context;
}
