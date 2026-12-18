import type { FC } from 'react';
import { ProfileCard } from 'entities/User';
import { Page } from 'widgets/Page';

const ProfilePage: FC = () => {
	return (
		<Page centered>
			<ProfileCard />
		</Page>
	);
};

export default ProfilePage;
