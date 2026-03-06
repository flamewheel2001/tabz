import useFullContext from "../Context/Context";

import styles from "../ComponentCSS/HomePage.module.css";

export default function HomePage({}) {
  const { state, dispatch } = useFullContext();
  return <div>HomePage</div>;
}
