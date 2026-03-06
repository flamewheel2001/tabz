import useFullContext from "../Context/Context";

import styles from "../ComponentCSS/AdminPage.module.css";

export default function AdminPage({}) {
  const { state, dispatch } = useFullContext();
  return <div>AdminPage</div>;
}
