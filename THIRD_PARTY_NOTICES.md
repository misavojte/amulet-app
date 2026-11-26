# Third-party materials

The MIT License in [LICENSE](LICENSE) covers the source code of this application. It does not
cover the materials below, which remain the property of their authors or owners. If you reuse
them, cite the original sources and follow their terms of use.

## Questionnaires

The English item texts are stored in `src/locales/en.json` under `questions.<id>`, the Czech and
Polish translations in `cs.json` and `pl.json`. The scoring keys are in
`src/configs/thinkingStyleItems.ts` and `src/configs/beliefInventoryItems.ts`.

### Comprehensive Thinking Styles Questionnaire (CTSQ), items Q1TS–Q24TS

Newton, C., Feeney, J., & Pennycook, G. (2024). On the disposition to think analytically: Four
distinct intuitive-analytic thinking styles. _Personality and Social Psychology Bulletin, 50_(6),
906–923. https://doi.org/10.1177/01461672231154886

Subscales: actively open-minded thinking (Q1–Q6, reverse-scored), close-minded thinking (Q7–Q12),
preference for intuitive thinking (Q13–Q18), preference for effortful thinking (Q19–Q24,
reverse-scored).

### Illusory Beliefs Inventory (IBI), items Q1IBI–Q24IBI

Kingdon, B. L., Egan, S. J., & Rees, C. S. (2012). The Illusory Beliefs Inventory: A new measure
of magical thinking and its relationship with obsessive compulsive disorder. _Behavioural and
Cognitive Psychotherapy, 40_(1), 39–53. https://doi.org/10.1017/S1352465811000245

Subscales: magical beliefs (Q1–Q10), spirituality (Q11–Q19), internal state / thought-action
fusion (Q20–Q24). Reverse-scored items: Q7, Q8, Q11, Q13, Q15, Q17, Q19. This app weights item
scores by the factor loadings reported in the paper above (see `beliefInventoryItems.ts`); this
weighting is not part of the original scoring instructions.

## Images

- `static/upol.png` – logo of Palacký University Olomouc, a trademark of the university. Replace
  it with your own institution's logo when reusing the app.
- `static/flags/*.svg` – national flags.
