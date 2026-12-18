import type { FC } from 'react';
import type { Quiz } from '../../model/types';
import { Flex, Skeleton, Td, Tooltip, Tr, Text } from '@chakra-ui/react';
import { memo, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { getQuizPage } from 'shared/utils';
import { QuestionService } from '../../api/QuestionService';
import { QuizService } from '../../api/QuizService';
import { UserService } from '../../api/UserService';
import { formatterOptions } from '../../lib/options';
import { PrivacyIcons } from '../QuizTable/PrivacyIcons';

interface PublicQuizTableRowProps {
	quiz: Quiz;
}

type RowErrors = {
	participants: boolean;
	questions: boolean;
	author: boolean;
};

export const PublicQuizTableRow: FC<PublicQuizTableRowProps> = memo((props) => {
	const { quiz } = props;
	const { t } = useTranslation();
	const [authorEmail, setAuthorEmail] = useState<string>('');
	const [participantsAmount, setParticipantsAmount] = useState<number>(0);
	const [questionsAmount, setQuestionsAmount] = useState<number>(0);
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const [errors, setErrors] = useState<RowErrors>({
		participants: false,
		questions: false,
		author: false,
	});
	const formatter = new Intl.DateTimeFormat('en-US', formatterOptions);
	
	useEffect(() => {
		const initQuizExtraData = async () => {
			setIsLoading(true);
	
			const [participants, questions, user] = await Promise.allSettled([
				QuizService.countParticipants(quiz._id),
				QuestionService.countQuizQuestions(quiz._id),
				UserService.getUser(quiz.authorId),
			]);
	
			if (participants.status === 'fulfilled') setParticipantsAmount(participants.value);
			if (questions.status === 'fulfilled') setQuestionsAmount(questions.value);
			if (user.status === 'fulfilled') setAuthorEmail(user.value?.email ?? 'error');
	
			setErrors({
				participants: participants.status === 'rejected',
				questions: questions.status === 'rejected',
				author: user.status === 'rejected',
			});
	
			setIsLoading(false);
		};

		initQuizExtraData();
	}, [quiz._id, quiz.authorId]);

	const renderCell = (hasError: boolean, value: string | number) => {
		return hasError ? (
			<Tooltip label={t('errors.load_failed')}>
				<Text as='span' color='red.500' cursor='help' fontWeight='bold'>
					—
				</Text>
			</Tooltip>
		) : (
			value
		);
	};

	return (
		<Tr>
			<Td>
				<Flex alignItems='center' gap='10px'>
					<Link
						to={getQuizPage(quiz._id)}
						style={{
							maxWidth: '200px',
							textOverflow: 'ellipsis',
							overflow: 'hidden',
						}}
					>
						{quiz.title}
					</Link>
					<PrivacyIcons privacy={quiz.privacy} />
				</Flex>
			</Td>
			<Td>{formatter.format(new Date(quiz.createdAt)).split('/').join('.')}</Td>
			<Td isNumeric>
				{isLoading ? (
					<Skeleton height='15px' width='30px' margin='0 0 0 auto' />
				) : (
					renderCell(errors.questions, questionsAmount)
				)}
			</Td>
			<Td isNumeric>
				{isLoading ? (
					<Skeleton height='15px' width='30px' margin='0 0 0 auto' />
				) : (
					renderCell(errors.participants, participantsAmount)
				)}
			</Td>
			<Td>
				{isLoading ? (
					<Skeleton height='15px' width='120px' />
				) : (
					renderCell(errors.author, authorEmail)
				)}
			</Td>
		</Tr>
	);
});
