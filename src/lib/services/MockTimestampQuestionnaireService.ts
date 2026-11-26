import type {
	ITimestampQuestionAmuletService,
	QuestionnaireScore
} from '$lib/interfaces/IQuestionAmulet';
import { scoreAnswers } from '$lib/scoring';

/** Scores answers locally and prints them to the console. Used by /mock/questionnaire. */
export class MockTimestampQuestionnaireService implements ITimestampQuestionAmuletService {
	lastScore: QuestionnaireScore | null = null;

	async startQuestions(): Promise<void> {
		console.info('Questionnaire started');
	}

	async saveTimestampQuestion(question: string, answer: string): Promise<void> {
		console.info('Answer', question, answer);
	}

	getScore(data: { id: string; value: string }[]): QuestionnaireScore {
		const { beliefInventory, thinkingStyle, otherAnswers } = scoreAnswers(data);
		this.lastScore = {
			...beliefInventory,
			...thinkingStyle,
			...otherAnswers,
			userId: 'mock-user',
			sessionId: 'mock-session',
			timestamp: Date.now()
		};
		return this.lastScore;
	}

	async saveQuestions(data: { id: string; value: string }[]): Promise<void> {
		console.info('Questionnaire score', this.getScore(data));
	}
}
