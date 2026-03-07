import { createContext, useContext, useReducer } from "react";
import useFullContext from "./Context";
import { Pagez } from "../Models/model";

const initialState = {
  isLoading: false,
  path: "",
  params: "",
  Tabs: {
    0: { path: "/", label: "Home", params: {}, cached: true, data: null },
    1: { path: "admin", label: "Admin", params: {}, cached: false, data: null },
    TabOrder: [0, 1],
    CurrentTab: 0,
  },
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

    case "setTabs":
      return { ...state, Tabs: { ...state.Tabs, ...action.payload } };

    case "setCurrentTab":
      return { ...state, Tabs: { ...state.Tabs, CurrentTab: action.payload } };

    case "setTabOrder":
      return { ...state, Tabs: { ...state.Tabs, TabOrder: action.payload } };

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

    if (state.Tabs[state.Tabs.CurrentTab].path !== path) {
      let swapTab = Object.entries(state.Tabs)
        .map(([key, value]) => {
          if (value?.path === path) {
            return [key, value];
          }
        })
        .filter((el) => {
          if (el) {
            return el;
          }
        })?.[0]?.[0];

      console.log({ swapTab, path });
      if (swapTab !== undefined) {
        dispatch({
          type: "setCurrentTab",
          payload: parseInt(swapTab),
        });
      } else {
        if (Pagez.includes(params.page?.toLowerCase())) {
          addNewTab(
            path,
            params,
            path.slice(0, 1).toLocaleUpperCase() + path.slice(1),
            false,
            null,
          );
        } else {
          navigate("/");
        }
      }

      console.log({
        currentTab: state.Tabs.CurrentTab,
        //state.Tabs[state.Tabs.CurrentTab].path,
        newestPath: path,
        swapTab,
      });
    }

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

  function addNewTab(
    path = "",
    params = {},
    label = "",
    cached = false,
    data = null,
  ) {
    let newTab = {
      path: path,
      params: params,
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

    let newTabOrder = [...state.Tabs.TabOrder];
    newTabOrder.push(tabNumbaz);

    console.log({
      type: "setTabs",
      payload: {
        [tabNumbaz]: newTab,
        CurrentTab: tabNumbaz,
        TabOrder: newTabOrder,
      },
    });

    dispatch({
      type: "setTabs",
      payload: {
        [tabNumbaz]: newTab,
        CurrentTab: tabNumbaz,
        TabOrder: newTabOrder,
      },
    });
  }

  function closeTab(tabNumber) {
    console.log({ closeTab: tabNumber });
    if (state.Tabs.CurrentTab === tabNumber) {
      navigate(`${state.Tabs[0].path}`);
      dispatch({
        type: "setTabOrder",
        payload: state.Tabs.TabOrder.filter((toBeFiltered) => {
          if (toBeFiltered !== tabNumber) {
            return tabNumber;
          }
        }),
      });
      delete state.Tabs[tabNumber];
    } else {
      delete state.Tabs[tabNumber];
      dispatch({
        type: "setTabOrder",
        payload: state.Tabs.TabOrder.filter((toBeFiltered) => {
          if (toBeFiltered !== tabNumber) {
            return tabNumber;
          }
        }),
      });
    }
  }

  return (
    <NavContext.Provider
      value={{
        state,
        dispatch,
        parseURL,
        navigate,
        addNewTab,
        closeTab,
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
