import styles from './app.module.css';
import { Field } from './components';
import { useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registrationFormScheme } from './registration-form-scheme';

export const App = () => {
	const {
		register,
		handleSubmit,
		formState: { isValid, errors },
	} = useForm({
		defaultValues: {
			email: '',
			password: '',
			passcheck: '',
		},
		resolver: yupResolver(registrationFormScheme),
		mode: 'onTouched',
	});

	const submitButtonRef = useRef(null);

	useEffect(() => {
		if (isValid && submitButtonRef.current) {
			submitButtonRef.current.focus();
		}
	}, [isValid]);

	const onSubmit = ({ email, password }) => {
		console.log({ email, password });
	};

	return (
		<div className={styles.app}>
			<form onSubmit={handleSubmit(onSubmit)}>
				<Field
					type="email"
					placeholder="Почта..."
					error={errors.email?.message}
					{...register('email')}
				></Field>
				<Field
					type="password"
					placeholder="Пароль..."
					error={errors.password?.message}
					{...register('password')}
				></Field>
				<Field
					type="password"
					placeholder="Повтор пароля..."
					error={errors.passcheck?.message}
					{...register('passcheck')}
				></Field>
				<button
					type="submit"
					className={styles.submitButton}
					disabled={!isValid}
					ref={submitButtonRef}
				>
					Зарегистрироваться
				</button>
			</form>
		</div>
	);
};
