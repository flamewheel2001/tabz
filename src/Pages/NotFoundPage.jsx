import useFullContext from "../Context/Context";

import styles from "../ComponentCSS/NotFoundPage.module.css";

export default function NotFoundPage({}) {
  const { state, dispatch } = useFullContext();
  return <div>404 Page Not Found</div>;
}
