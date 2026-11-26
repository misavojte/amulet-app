/** Persists questionnaire progress and results. */
export interface ITimestampQuestionService {
	startQuestions(): Promise<void>;
	saveTimestampQuestion(question: string, answer: string): Promise<void>;
	saveQuestions(data: { id: string; value: string }[]): Promise<void>;
}

/** Question definition before localisation, as listed in src/configs/questions.ts. */
export interface IQuestionDefinition {
	id: string;
	type: 'likert' | 'select' | 'text' | 'email' | 'number';
	required: boolean;
	/** Option values for `select` and `likert` questions; labels come from the locale files. */
	options?: readonly string[];
}

export interface IQuestionConfigBase {
	id: string;
	type: string;
	headingText: string;
	required: boolean;
	/** If the participant gives this answer, the questionnaire ends immediately. */
	preliminaryEndAnswer?: string;
}

export interface IQuestionConfigSelect extends IQuestionConfigBase {
	type: 'select';
	options: readonly { id: string; label: string }[];
	paragraphs?: readonly string[];
}

export interface IQuestionConfigLikert extends IQuestionConfigBase {
	type: 'likert';
	options: readonly string[];
	/** Labels shown under the lowest, middle and highest option. */
	label: { min: string; max: string; avg: string };
}

export interface IQuestionConfigText extends IQuestionConfigBase {
	type: 'text' | 'email' | 'number';
	confirmText: string;
}

export interface IQuestionConfigInstruction extends IQuestionConfigBase {
	type: 'instruction';
	paragraphs: readonly string[];
	confirmText: string;
}

export type IQuestion =
	| IQuestionConfigSelect
	| IQuestionConfigLikert
	| IQuestionConfigText
	| IQuestionConfigInstruction;

export type IQuestionBattery = readonly IQuestion[];

export type IQuestionResponse = {
	id: string;
	value: string;
	required: boolean;
};
