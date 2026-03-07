import { Reorder, motion, useAnimation } from "motion/react"; // Import Reorder components

import useNavContext from "../Context/NavContext";

import styles from "../ComponentCSS/TabHolder.module.css";

export default function TabHolder({ children }) {
  const { state, dispatch, navigate, closeTab } = useNavContext();
  const controls = useAnimation();
  function setTabOrder(data) {
    dispatch({ type: "setTabOrder", payload: data });
  }

  /**This holds the hovered animation behavior and its intial state */
  const cardVariants = {
    hovered: { scale: [null, 1.1, 1.3], transition: { duration: 0.5 } },
    initial: { scale: 1 },
  };

  return (
    <div className="flex flex-col mt-0.5 pt-0">
      <Reorder.Group
        axis="x"
        values={state.Tabs.TabOrder}
        onReorder={setTabOrder}
        className="flex border-b-1 pb-[0.1rem]"
      >
        {state.Tabs.TabOrder.map((tabName) => (
          // Each tab is a Reorder.Item, the key and value should be unique
          <Reorder.Item
            key={state.Tabs[tabName].path}
            value={tabName}
            variants={cardVariants}
            initial="initial"
            whileHover="hovered"
            drag="x"
            className="list-none"
            style={{
              listStyleType: "none",
              display: "inline-block",
              cursor: "grab",
            }}
            transition={{
              duration: 0.3,
              ease: "easeOut",
            }}
            animate={controls}
            onDragEnd={() => {
              controls.start("initial");
            }}
          >
            <motion.div
              key={`TabOrder${tabName}Div`}
              className={`inline gap-3 text-xl px-3 py-0.5 cursor-default ${state.Tabs[tabName].path === "/" ? "text-left px-5" : ""} ${state.Tabs.CurrentTab === tabName ? "bg-green-500 text-gray-950" : ""}`}
            >
              <button
                key={`TabLabel${tabName}`}
                onClick={(e) => {
                  if (state.Tabs.CurrentTab !== tabName) {
                    navigate(`${state.Tabs[tabName].path}`);
                  }
                }}
              >
                {state.Tabs?.[tabName]?.label}
              </button>
              {state.Tabs[tabName].path !== "/" && (
                <button
                  className="pl-3"
                  onClick={(e) => {
                    closeTab(tabName);
                  }}
                >
                  X
                </button>
              )}
            </motion.div>
          </Reorder.Item>
        ))}
      </Reorder.Group>

      {children}
    </div>
  );
}
