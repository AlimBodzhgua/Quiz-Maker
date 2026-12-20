import type { FC, ReactNode } from 'react';
import { useUserStore } from 'entities/User';
import { Navigate } from 'react-router-dom';
import { AppRoutes } from 'shared/constants';

interface ProtectedFromAuthorizedProps {
	children: ReactNode;
}

export const ProtectedFromAuthorized: FC<ProtectedFromAuthorizedProps> = ({ children }) => {
	const isAuthenticated = useUserStore((state) => state.user);

	if (isAuthenticated) {
		return <Navigate to={AppRoutes.PUBLIC_QUIZZES} replace />;
	}

	return children;
};
