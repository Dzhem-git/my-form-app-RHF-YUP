import * as yup from 'yup';

export const registrationFormScheme = yup.object().shape({
	email: yup.string().required('Заполните почту').email('Почта введена неверно'),
	password: yup
		.string()
		.required('Заполните пароль')
		.min(8, 'пароль должен быть не менее 8 символов')
		.matches(
			/^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>])/,
			'Пароль должен содержать буквы, цифры и спецсимволы',
		),
	passcheck: yup
		.string()
		.required('Заполните повтор пароля')
		.oneOf([yup.ref('password'), null], 'Пароли не совпадают'),
});
