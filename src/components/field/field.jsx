import styles from './field.module.css';

export const Field = ({ error, ...props }) => {
	return (
		<div className={styles.field}>
			<input {...props}></input>
			{error && <span className={styles.errorLabel}>{error}</span>}
		</div>
	);
};
