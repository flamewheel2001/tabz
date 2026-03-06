import useFullContext from "../Context/Context";

import styles from "../ComponentCSS/TechnicianPage.module.css";

export default function TechnicianPage({}) {
  const { state, dispatch } = useFullContext();
  return <div>Technician Page</div>;
}
