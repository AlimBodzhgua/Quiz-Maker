import type { Quiz } from 'entities/Quiz';
import type { FC, ReactNode } from 'react';

import { CheckIcon, DeleteIcon, EditIcon, SettingsIcon } from '@chakra-ui/icons';
import {
	Button,
	Flex,
	Input,
	InputGroup,
	InputRightAddon,
	Tooltip,
	useDisclosure,
} from '@chakra-ui/react';
import { useQuizzesStore } from 'entities/Quiz';
import { memo, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useHover } from 'shared/lib/hooks';
import { AppDialog } from 'shared/UI';
import { getQueryParam } from 'shared/utils';

import { useCreateQuiz } from '../model/store';

type QuizSettingsManagerParams = {
	isOpen: boolean;
	onClose: () => void;
	onUpdate: (quiz: Partial<Quiz>) => Promise<Quiz>;
};

interface CreateQuizFormProps {
	renderQuizSettingsManager: (params: QuizSettingsManagerParams) => ReactNode;
}

export const CreateQuizForm: FC<CreateQuizFormProps> = memo((props) => {
	const { renderQuizSettingsManager } = props;
	const { t } = useTranslation();
	const { isOpen, onOpen, onClose } = useDisclosure();
	const {
		isOpen: isSettingsModalOpen,
		onOpen: onOpenSettingsModal,
		onClose: onCloseSettingsModal,
	} = useDisclosure();
	const [title, setTitle] = useState<string>('');
	const [isSaved, setIsSaved] = useState<boolean>(false);
	const [isDeleting, setIsDeleting] = useState<boolean>(false);
	const { isHover, hoverProps } = useHover();
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const createQuiz = useCreateQuiz((state) => state.createQuiz);
	const updateQuiz = useCreateQuiz((state) => state.updateQuiz);
	const removeQuiz = useQuizzesStore((state) => state.removeQuiz);
	const navigate = useNavigate();
	const inputRef = useRef<HTMLInputElement | null>(null);
	const quizId = useCreateQuiz((state) => state.quizId);
	const isSmallLength = title.length <= 3;

	const onTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setTitle(e.target.value);
	};

	const onEdit = () => setIsSaved(false);

	const onRemove = async () => {
		if (quizId) {
			setIsDeleting(true);
			await removeQuiz(quizId);
			setIsDeleting(false);
			onClose();
			navigate('/');
		}
	};

	const onSaveQuiz = async () => {
		const quizId = getQueryParam('id');
		setIsLoading(true);

		if (quizId.length) {
			await updateQuiz({ title });
		} else {
			await createQuiz(title);
		}

		setIsLoading(false);
		setIsSaved(true);
	};

	const onPressEnter = (e: KeyboardEvent) => {
		const isFocused = document.activeElement === inputRef.current;

		if (e.key === 'Enter' && isFocused) {
			onSaveQuiz();
		} else if (e.key === 'Escape' && isFocused) {
			inputRef.current?.blur();
		}
	};

	useEffect(() => {
		window.addEventListener('keydown', onPressEnter);

		return () => window.removeEventListener('keydown', onPressEnter);
	}, [onPressEnter]);

	return (
		<Flex gap='15px' {...hoverProps}>
			<InputGroup>
				<Input
					placeholder={t('quiz_create.title')}
					value={title}
					onChange={onTitleChange}
					disabled={isSaved}
					ref={inputRef}
					flex={1}
				/>
				<InputRightAddon
					display='flex'
					w='100%'
					maxW='fit-content'
				>
					{isSaved && isHover ? (
						<Flex justify='center' align='flex-start'>
							<Button
								onClick={onEdit}
								size='md'
								variant='unstyled'
								_hover={{ color: 'blue.500' }}>
								<EditIcon />
							</Button>
							<AppDialog
								isLoading={isDeleting}
								header={t('quiz_dialog.delete.quiz.title')}
								body={t('quiz_dialog.delete.confirm_single')}
								actionText={t('buttons.delete')}
								isOpen={isOpen}
								onClose={onClose}
								actionHandler={onRemove}
							>
								<Button
									onClick={onOpen}
									size='md'
									variant='unstyled'
									_hover={{ color: 'red.400' }}
								>
									<DeleteIcon />
								</Button>
							</AppDialog>
						</Flex>
					) : (
						<Tooltip
							hasArrow
							placement='bottom'
							isDisabled={!isSmallLength}
							label={t('quiz_create.validations.title_too_short')}
						>
							<Button
								onClick={onSaveQuiz}
								disabled={isSaved || isSmallLength}
								isLoading={isLoading}
							>
								{isSaved ? (
									<Flex gap='5px' align='center'>
										{t('buttons.saved')}
										&nbsp;
										<CheckIcon fontSize='14px' />
									</Flex>
								) : (
									t('buttons.save')
								)}
							</Button>
						</Tooltip>
					)}
				</InputRightAddon>
				<Button onClick={onOpenSettingsModal} disabled={!isSaved} ml='5px'>
					<SettingsIcon />
				</Button>
				{renderQuizSettingsManager({
					isOpen: isSettingsModalOpen,
					onClose: onCloseSettingsModal,
					onUpdate: updateQuiz,
				})}
			</InputGroup>
		</Flex>
	);
});
