export const getTokenLink = (quizId: string, token: string) => {
	return `${window.location.origin}/quiz/${quizId}?token=${token}`;
}
