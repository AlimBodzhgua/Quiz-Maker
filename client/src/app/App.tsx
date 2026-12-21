import type { FC } from 'react';
import { useUserStore } from 'entities/User';
import { Suspense, useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { AppLoader } from 'shared/UI';
import { router } from './providers/router/router';
import 'shared/config/i18n';

export const App: FC = () => {
	const initUser = useUserStore((state) => state.initUser);

	useEffect(() => {
		initUser();
	}, [initUser]);

	return (
		<Suspense fallback={<AppLoader />}>
			<RouterProvider router={router} />
		</Suspense>
	);
};
