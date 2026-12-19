import type { FC } from 'react';
import type { Answer, Question, QuestionType } from '../../model/types';
import {
	Alert,
	AlertDescription,
	AlertIcon,
	AlertTitle,
	Box,
	Button,
	Card,
	CardBody,
	CardFooter,
	CardHeader,
	Flex,
	Heading,
	ListItem,
	Skeleton,
	Text,
	Tooltip,
} from '@chakra-ui/react';
import { memo, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnswersService } from '../../api/AnswersService';
import RequiredIcon from '../../assets/required.svg';
import { useCurrentQuiz } from '../../model/store/currentQuiz';
import {
	CheckBoxAnswers,
	InputAnswer,
	RadioButtonAnswers,
	TrueOrFalseAnswers,
} from '../QuestionTypeAnswers';

interface QuestionItemProps {
	question: Question;
}

export const QuestionItem: FC<QuestionItemProps> = memo(({ question }) => {
	const { t } = useTranslation();
	const currentQuiz = useCurrentQuiz((state) => state.quiz);
	const addAnsweredQuestionId = useCurrentQuiz((state) => state.addAnsweredQuestionId);
	const [isLoading, setIsLoading] = useState<boolean>(false);
	const [answers, setAnswers] = useState<Answer[]>([]);
	const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
	const [isError, setIsError] = useState<boolean>(false);

	useEffect(() => {
		if (!currentQuiz) return;

		const initAnswers = async () => {
			setIsLoading(true);

			try {
				const answers = await AnswersService.fetchQuestionAnswers(
					currentQuiz._id,
					question._id,
				);
				setAnswers(answers);
			} catch (err) {
				setIsError(true);
			} finally {
				setIsLoading(false);
			}
		};

		initAnswers();
	}, []);

	const mapToQuestionTypeAnswers: Record<QuestionType, JSX.Element> = useMemo(() => ({
		multipleAnswer: <CheckBoxAnswers answers={answers} isAnswerSubmit={isSubmitted} />,
		oneAnswer: <RadioButtonAnswers answers={answers} isAnswerSubmit={isSubmitted} />,
		inputAnswer: <InputAnswer answers={answers} isAnswerSubmit={isSubmitted} />,
		trueOrFalse: <TrueOrFalseAnswers answers={answers} isAnswerSubmit={isSubmitted} />,
	} as const), [answers, isSubmitted]);

	const onSubmit = () => {
		setIsSubmitted(true);
		addAnsweredQuestionId(question._id);
	};

	if (isLoading) {
		return (
			<ListItem m='16px 0'>
				<Card minW='md' maxW='xl'>
					<CardHeader pb='0'>
					<Flex align='center'>
						<Text size='lg' mr='6px'>{`${question.order})`}</Text>
						<Heading size='md' as='h4'>{question.description}</Heading>
					</Flex>
					</CardHeader>
					<CardBody>
						<Skeleton height='72px' />
					</CardBody>
				</Card>
			</ListItem>
		);
	}

	return (
		<ListItem m='16px 0'>
			<Card minW='md' maxW='xl' bgColor={'bg.secondary'}>
				<CardHeader pb='0'>
					<Flex align='center'>
						<Text size='lg' mr='6px'>{`${question.order})`}</Text>
						<Heading size='md' as='h4'>
							{question.description}
						</Heading>
						{!question.isRequired && (
							<Tooltip
								hasArrow
								placement='right-end'
								label='This question is not required'
							>
								<Box>
									<RequiredIcon />
								</Box>
							</Tooltip>
						)}
					</Flex>
				</CardHeader>
				{isError ? (
					<Alert status='error' variant='left-accent' my='5'>
						<Flex direction='column'>
							<Flex>
								<AlertIcon />
								<AlertTitle>{t('Error fetching answers!')}</AlertTitle>
							</Flex>
							<AlertDescription p='0 32px'>
								{t(
									'Something went wrong trying to fetch answers. Reload the page or try it later.',
								)}
							</AlertDescription>
						</Flex>
					</Alert>
				) : (
					<>
						<CardBody>{mapToQuestionTypeAnswers[question.type]}</CardBody>
						<CardFooter justify='flex-end' pt='0'>
							<Button size='sm' onClick={onSubmit} disabled={isSubmitted}>
								{t('buttons.submit_answer')}
							</Button>
						</CardFooter>
					</>
				)}
			</Card>
		</ListItem>
	);
});
