import type { FC } from 'react';

import { CheckIcon } from '@chakra-ui/icons';
import {
	Avatar,
	Box,
	Button,
	Flex,
	Heading,
	Link,
	Menu,
	MenuButton,
	MenuItem,
	MenuList,
	Text,
	WrapItem,
} from '@chakra-ui/react';
import { useUserStore } from 'entities/User';
import { useQuizzesStore } from 'entities/Quiz';
import { LangSwitcher } from 'features/LangSwitcher';
import { ThemeSwitcher } from 'features/ThemeSwitcher';
import { memo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { AppRoutes } from 'shared/constants';

import AvatarIcon from '../assets/avatar.svg';
import ListIcon from '../assets/list.svg';
import ProfileIcon from '../assets/profile.svg';
import SignOutIcon from '../assets/signOut.svg';
import ListBulletsIcon from '../assets/unorderedList.svg';

export const Header: FC = memo(() => {
	const { t } = useTranslation();
	const user = useUserStore((state) => state.user);
	const isInitialized = useUserStore((state) => state.isInitialized);
	const signOut = useUserStore((state) => state.signOutUser);
	const resetQuizzes = useQuizzesStore((state) => state.reset);
	
	const navigate = useNavigate();

	const handleLogout = () => {
		signOut();
		resetQuizzes();
		navigate('/login');
	};

	return (
		<Box
			display='flex'
			alignItems='center'
			justifyContent='space-between'
			bg='blue.500'
			w='100%'
			minH='65px'
			p='0 64px'
			as='header'
			zIndex='101'
		>
			<Heading size='md' color='whiteAlpha.900' display='flex'>
				<Box fontWeight='medium'>Quiz</Box>
				Maker
			</Heading>
			<Flex gap='14px'>
				{(isInitialized && !user) ? (
					<Flex gap='10px' align='center'>
						<WrapItem>
							<Button
								to={AppRoutes.REGISTER}
								as={RouterLink}
								variant='outline'
								color='whiteAlpha.900'
								size='sm'
								_hover={{ bg: 'gray.700' }}
							>
								{t('auth.register.button')}
							</Button>
						</WrapItem>
						<WrapItem>
							<Button
								to={AppRoutes.LOGIN}
								as={RouterLink}
								variant='outline'
								color='whiteAlpha.900'
								size='sm'
								_hover={{ bg: 'gray.700' }}
							>
								{t('auth.login.button')}
							</Button>
						</WrapItem>
					</Flex>
				) : (
					<Flex>
						<Link
							as={RouterLink}
							to={AppRoutes.PUBLIC_QUIZZES}
							color='white'
							mr='24px'
							display='flex'
							alignItems='center'
							justifyContent='center'
							gap='4px'
						>
							<ListIcon />
							<Text fontSize='15px'>{t('navigation.public_quizzes')}</Text>
						</Link>

						<Menu placement='bottom'>
							<MenuButton>
								<Avatar
									icon={<ProfileIcon />}
									size='sm'
									bg='gray.100'
								/>
							</MenuButton>
							<MenuList
								display='flex'
								flexDirection='column'
								justifyContent='center'
								minW='0'
								w='145px'
							>
								<MenuItem
									as={RouterLink}
									to={AppRoutes.USER_QUIZZES}
									icon={<ListBulletsIcon />}
								>
									{t('navigation.my_quizzes')}
								</MenuItem>
								<MenuItem
									as={RouterLink}
									to={AppRoutes.COMPLETED_QUIZZES}
									icon={<CheckIcon color='#000' />}
								>
									{t('navigation.completed')}
								</MenuItem>
								<MenuItem
									as={RouterLink}
									to={AppRoutes.PROFILE}
									icon={<AvatarIcon />}
								>
									{t('navigation.profile')}
								</MenuItem>
								<MenuItem onClick={handleLogout} icon={<SignOutIcon />}>
									{t('navigation.logout')}
								</MenuItem>
							</MenuList>
						</Menu>
					</Flex>
				)}
				<LangSwitcher />
				<ThemeSwitcher />
			</Flex>
		</Box>
	);
});
