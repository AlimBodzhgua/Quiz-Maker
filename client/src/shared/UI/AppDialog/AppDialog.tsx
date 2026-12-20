import type { AlertDialogProps } from '@chakra-ui/react';
import type { FC, ReactElement, ReactNode } from 'react';

import {
	AlertDialog,
	AlertDialogBody,
	AlertDialogContent,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogOverlay,
	Button,
} from '@chakra-ui/react';
import { memo, useRef } from 'react';
import { useTranslation } from 'react-i18next';

interface AppDialogProps extends Omit<AlertDialogProps, 'leastDestructiveRef' | 'children'> {
	header: ReactNode;
	body: ReactNode;
	actionText: string;
	isOpen: boolean;
	isLoading?: boolean;
	children?: ReactNode | ReactElement;
	onClose: () => void;
	actionHandler: () => void;
}

export const AppDialog: FC<AppDialogProps> = memo((props) => {
	const {
		header,
		body,
		actionText,
		isOpen,
		isLoading,
		children,
		onClose,
		actionHandler,
		...otherProps
	} = props;
	const { t } = useTranslation();
	const cancelRef = useRef<HTMLButtonElement>(null);

	return (
		<>
			{children}
			<AlertDialog
				{...otherProps}
				isOpen={isOpen}
				onClose={onClose}
				leastDestructiveRef={cancelRef}
				isCentered
			>
				<AlertDialogOverlay bgColor='overlay.primary'>
					<AlertDialogContent bgColor='bg.secondary'>
						<AlertDialogHeader fontSize='lg' fontWeight='bold'>
							{header}
						</AlertDialogHeader>

						<AlertDialogBody>{body}</AlertDialogBody>

						<AlertDialogFooter>
							<Button onClick={onClose} ref={cancelRef}>
								{t('buttons.cancel')}
							</Button>
							<Button
								ml={3}
								bgColor='red.500'
								color='whiteAlpha.900'
								onClick={actionHandler}
								isLoading={isLoading}
							>
								{actionText}
							</Button>
						</AlertDialogFooter>
					</AlertDialogContent>
				</AlertDialogOverlay>
			</AlertDialog>
		</>
	);
});
