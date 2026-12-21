import type { FC, ReactNode } from 'react';
import { useUserStore } from 'entities/User';
import { Navigate, useLocation } from 'react-router-dom';
import { AppRoutes } from 'shared/constants';
import { AppLoader } from 'shared/UI';

interface AuthRequireProps {
	children: ReactNode;
}

export const AuthRequire: FC<AuthRequireProps> = ({ children }) => {
	const user = useUserStore((state) => state.user);
	const isInitialized = useUserStore((state) => state.isInitialized);
	const location = useLocation();

	if (!isInitialized) {
		return <AppLoader />
	}

	if (!user) {
		const from = location.pathname + location.search;
		return <Navigate to={AppRoutes.LOGIN} state={{ from }} replace />;
	}

	return children;
};
