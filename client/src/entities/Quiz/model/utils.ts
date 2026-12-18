export const getTokenLink = (quizId: string, token: string) => {
	return `${window.location.origin}/${quizId}?token=${token}`;
}
