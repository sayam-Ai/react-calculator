import styles from "./DisplayElement.module.css";

const DisplayElement = ({ value }) => {
  return (
    <input type="text" className={styles.display} value={value} readOnly />
  );
};

export default DisplayElement;
