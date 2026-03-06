import { motion } from "motion/react";

import useFullContext from "../Context/Context";
import useNavContext from "../Context/NavContext";

import styles from "../ComponentCSS/TabHolder.module.css";

export default function TabHolder({ children }) {
  const { state, dispatch, addNewTab } = useFullContext();
  const { navigate } = useNavContext();
  return (
    <div className="flex flex-col mt-0 pt-0">
      <div className="flex border-b-1">
        {state.Tabs.TabOrder.map((el) => {
          return (
            <motion.div
              key={`TabOrder${el}Div`}
              className={`flex gap-3 text-xl px-3 py-0.5 cursor-default ${state.Tabs[el].path === "/" ? "pr-12" : ""} ${state.Tabs.CurrentTab === el ? "bg-green-500 text-gray-950" : ""}`}
              whileHover={{
                scale: [null, 1.1, 1.3],
                transition: { duration: 0.5 },
              }}
              transition={{
                duration: 0.3,
                ease: "easeOut",
              }}
              onAnimationComplete={(e) => {}}
            >
              <button
                key={`TabLabel${el}`}
                onClick={(e) => {
                  if (state.Tabs.CurrentTab !== el) {
                    console.log({ tabSelect: el });
                    addNewTab();
                    navigate(`${state.Tabs[el].path}`);
                  }
                }}
              >
                {state.Tabs?.[el]?.label}
              </button>
              {state.Tabs[el].path !== "/" && (
                <button
                  onClick={(e) => {
                    if (state.Tabs.CurrentTab === el) {
                      navigate(`${state.Tabs[0].path}`);
                      dispatch({
                        type: "setTabOrder",
                        payload: state.Tabs.TabOrder.filter((toBeFiltered) => {
                          if (toBeFiltered !== el) {
                            return el;
                          }
                        }),
                      });
                      delete state.Tabs[el];
                    } else {
                      delete state.Tabs[el];
                      dispatch({
                        type: "setTabOrder",
                        payload: state.Tabs.TabOrder.filter((toBeFiltered) => {
                          if (toBeFiltered !== el) {
                            return el;
                          }
                        }),
                      });
                    }
                  }}
                >
                  X
                </button>
              )}
            </motion.div>
          );
        })}
      </div>
      {children}
    </div>
  );
}
