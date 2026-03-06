import useFullContext from "../Context/Context";

import styles from "../ComponentCSS/QualityControlPage.module.css";

export default function QualityControlPage({}) {
  const { state, dispatch } = useFullContext();
  return <div>Quality Control Page</div>;
}
