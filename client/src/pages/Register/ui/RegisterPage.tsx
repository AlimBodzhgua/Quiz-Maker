import type { FC } from 'react';

import { RegisterForm } from 'features/Auth';
import { Page } from 'shared/UI';

const RegisterPage: FC = () => {
	return (
		<Page centered>
			<RegisterForm />
		</Page>
	);
};

export default RegisterPage;
