import styles from './Section.module.css';

export default function Section({ id, title, children, className }) {
  return (
    <section id={id} className={`${styles.section} ${className || ''}`}>
      <div className={styles.section__container}>
        {title && <h2 className={styles.section__title}>{title}</h2>}
        {children}
      </div>
    </section>
  );
}
