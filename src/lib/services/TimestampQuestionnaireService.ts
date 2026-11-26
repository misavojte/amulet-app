import type {
	ITimestampQuestionAmuletService,
	QuestionnaireScore
} from '$lib/interfaces/IQuestionAmulet';
import { scoreAnswers } from '$lib/scoring';
import { get } from 'svelte/store';
import { writeQuestionnaireScore, writeTimestampQuestionnaire } from '../../firebase';
import type { UserStateStore } from '../../stores/UserState';

/** Questionnaire that follows the game. Uses the same user and session as the game. */
export class TimestampQuestionnaireService implements ITimestampQuestionAmuletService {
	lastScore: QuestionnaireScore | null = null;

	constructor(private userState: UserStateStore) {}

	private identity() {
		const { userId, sessionId } = get(this.userState);
		if (!userId || !sessionId) {
			throw new Error('User ID or session ID is not set');
		}
		return { userId, sessionId };
	}

	startQuestions(): Promise<void> {
		return writeTimestampQuestionnaire({
			timestamp: Date.now(),
			type: 'start',
			...this.identity()
		});
	}

	saveTimestampQuestion(question: string, answer: string): Promise<void> {
		return writeTimestampQuestionnaire({
			timestamp: Date.now(),
			type: 'answer',
			question,
			answer,
			...this.identity()
		});
	}

	getScore(data: { id: string; value: string }[]): QuestionnaireScore {
		const { beliefInventory, thinkingStyle, otherAnswers } = scoreAnswers(data);
		this.lastScore = {
			...beliefInventory,
			...thinkingStyle,
			...otherAnswers,
			...this.identity(),
			timestamp: Date.now()
		};
		return this.lastScore;
	}

	async saveQuestions(data: { id: string; value: string }[]): Promise<void> {
		await writeQuestionnaireScore(this.getScore(data));
	}
}
