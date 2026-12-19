import type { FC } from 'react';
import { LoginForm } from 'features/Auth';
import { Page } from 'shared/UI';

const LoginPage: FC = () => {
	return (
		<Page centered>
			<LoginForm />
		</Page>
	);
};

export default LoginPage;
