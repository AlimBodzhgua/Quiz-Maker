import type { FC } from 'react';
import { EmailIcon, LockIcon, ViewIcon, ViewOffIcon } from '@chakra-ui/icons';
import {
	Alert,
	AlertDescription,
	AlertIcon,
	Button,
	Card,
	Flex,
	Heading,
	Input,
	InputGroup,
	InputLeftElement,
	InputRightElement,
} from '@chakra-ui/react';
import { useSignUpUser } from 'entities/User';
import { memo, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export const RegisterForm: FC = memo(() => {
	const { t } = useTranslation();
	const { signUpUser, isLoading, hasError } = useSignUpUser();
	const [email, setEmail] = useState<string>('');
	const [password, setPassword] = useState<string>('');
	const [showPassword, setShowPassword] = useState<boolean>(false);

	const onPressEnter = (e: KeyboardEvent) => {
		if (e.key === 'Enter') {
			signUpUser(email, password);
		}
	};

	useEffect(() => {
		window.addEventListener('keydown', onPressEnter);

		return () => window.removeEventListener('keydown', onPressEnter);
	}, [onPressEnter]);

	const onEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setEmail(e.target.value);
	};

	const onPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setPassword(e.target.value);
	};

	const onToggleShowPassword = () => setShowPassword((prev) => !prev);

	const handleRegister = async (e: React.FormEvent) => {
		e.preventDefault();
		await signUpUser(email, password);
	};

	return (
		<Card
			display='flex'
			alignItems='center'
			flexDirection='column'
			maxW='435px'
			w='100%'
			gap='10px'
			p='14px 18px'
			as='form'
			onSubmit={handleRegister}
		>
			<Heading size='xl' color='gray.600' mb='12px'>
				{t('auth.register.title')}
			</Heading>
			<InputGroup>
				<InputLeftElement>
					<EmailIcon />
				</InputLeftElement>
				<Input
					placeholder={t('Email')}
					value={email}
					onChange={onEmailChange}
					variant='filled'
					size='md'
					isInvalid={!!hasError}
				/>
			</InputGroup>
			<InputGroup>
				<InputLeftElement>
					<LockIcon />
				</InputLeftElement>
				<Input
					value={password}
					onChange={onPasswordChange}
					type={showPassword ? 'text' : 'password'}
					isInvalid={!!hasError}
					placeholder={t('Password')}
					variant='filled'
					size='md'
				/>
				<InputRightElement width='4.5rem'>
					<Button variant='unstyled' onClick={onToggleShowPassword}>
						{showPassword
							? <ViewOffIcon color='##726e6e' />
							: <ViewIcon color='##726e6e' />
						}
					</Button>
				</InputRightElement>
			</InputGroup>

			{hasError && (
				<Alert
					status='error'
					variant='left-accent'
				>
					<Flex direction='column'>
						<Flex>
							<AlertIcon />
							<AlertDescription>{t('errors.register')}</AlertDescription>
						</Flex>
					</Flex>
				</Alert>
			)}

			<Button
				isLoading={isLoading}
				type='submit'
				bgColor='cyan.400'
				color='white'
				w='100%'
				mt='20px'
			>
				{t('auth.register.button')}
			</Button>
		</Card>
	);
});
