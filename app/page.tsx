import { PlanetsManager } from './components/PlanetsManager';
import styles from './style.module.css';

export default function Page() {
  return (
    <div className={styles.page}>
      <h1>Planetas</h1>
      <PlanetsManager />
    </div>
  );
};