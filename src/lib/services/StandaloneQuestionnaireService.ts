import type {
	ITimestampQuestionAmuletService,
	QuestionnaireScore
} from '$lib/interfaces/IQuestionAmulet';
import { scoreAnswers } from '$lib/scoring';
import {
	getAuthAnonymousUser,
	writeStandaloneQuestionnaireScore,
	writeStandaloneTimestampQuestionnaire
} from '../../firebase';

const randomSuffix = () => `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

/**
 * Questionnaire without the game (/questionnaire). Signs the participant in on first use and
 * stores data under the `standalone-*` database paths.
 */
export class StandaloneQuestionnaireService implements ITimestampQuestionAmuletService {
	private userId: string | null = null;
	private sessionId: string | null = null;
	lastScore: QuestionnaireScore | null = null;

	private async identity(): Promise<{ userId: string; sessionId: string }> {
		if (!this.userId) {
			try {
				this.userId = await getAuthAnonymousUser();
			} catch {
				// Keep the answers even if anonymous sign-in fails.
				this.userId = `anon_${randomSuffix()}`;
			}
		}
		this.sessionId ??= `standalone_session_${randomSuffix()}`;
		return { userId: this.userId, sessionId: this.sessionId };
	}

	async startQuestions(): Promise<void> {
		const identity = await this.identity();
		return writeStandaloneTimestampQuestionnaire({
			timestamp: Date.now(),
			type: 'start',
			...identity
		});
	}

	async saveTimestampQuestion(question: string, answer: string): Promise<void> {
		const identity = await this.identity();
		return writeStandaloneTimestampQuestionnaire({
			timestamp: Date.now(),
			type: 'answer',
			question,
			answer,
			...identity
		});
	}

	getScore(data: { id: string; value: string }[]): QuestionnaireScore {
		const { beliefInventory, thinkingStyle, otherAnswers } = scoreAnswers(data);
		this.lastScore = {
			...beliefInventory,
			...thinkingStyle,
			...otherAnswers,
			userId: this.userId ?? 'unknown_user',
			sessionId: this.sessionId ?? 'unknown_session',
			timestamp: Date.now()
		};
		return this.lastScore;
	}

	async saveQuestions(data: { id: string; value: string }[]): Promise<void> {
		await this.identity();
		await writeStandaloneQuestionnaireScore(this.getScore(data));
	}
}
