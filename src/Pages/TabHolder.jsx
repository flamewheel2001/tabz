import { motion } from "motion/react";

import useFullContext from "../Context/Context";
import useNavContext from "../Context/NavContext";

import styles from "../ComponentCSS/TabHolder.module.css";

export default function TabHolder({ children }) {
  const { state, dispatch } = useFullContext();
  const { state: navState, navigate, addNewTab, closeTab } = useNavContext();
  return (
    <div className="flex flex-col mt-0 pt-0">
      <div className="flex border-b-1">
        {navState.Tabs.TabOrder.map((el) => {
          console.log({ CurrentTab: navState.Tabs.CurrentTab, clickedTab: el });
          return (
            <motion.div
              key={`TabOrder${el}Div`}
              className={`flex gap-3 text-xl px-3 py-0.5 cursor-default ${navState.Tabs[el].path === "/" ? "pr-12" : ""} ${navState.Tabs.CurrentTab === el ? "bg-green-500 text-gray-950" : ""}`}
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
                  if (navState.Tabs.CurrentTab !== el) {
                    navigate(`${navState.Tabs[el].path}`);
                  }
                }}
              >
                {navState.Tabs?.[el]?.label}
              </button>
              {navState.Tabs[el].path !== "/" && (
                <button
                  onClick={(e) => {
                    closeTab(el);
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
