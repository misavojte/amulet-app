# The Amulet Experiment

A browser-based experiment on decision making under uncertainty. Participants play a short
treasure-hunt game in which they can take an amulet that may or may not change their chance of
winning. They then complete questionnaires on thinking style and magical beliefs, and see their
own results.

The app is a static [SvelteKit](https://kit.svelte.dev) site. Data are stored in a
[Firebase Realtime Database](https://firebase.google.com/docs/database). It is available in
English, Czech and Polish.

## Procedure

1. **Language choice** – English, Polish or Czech.
2. **Informed consent** – the experiment starts only after the participant agrees.
3. **Game** – 15 rounds. In each round the participant opens one of two boxes; one of them holds
   the treasure, worth 30 points. The first round is a practice round and is not scored. Before
   every scored round the participant can take the amulet (free) or refuse it. The amulet lasts
   for one round.
4. **Questionnaire** – five questions on the game, then the 48 scale items in random order, then
   age, gender and an optional e-mail address.
5. **Results** – thinking-style and belief profiles, the game score compared with all other
   participants, and a link to share the results.

### Experimental manipulation

Each participant is randomly assigned one scenario, which decides what the amulet does:

| Scenario     | Probability | Outcome with the amulet | Outcome without the amulet |
| ------------ | ----------- | ----------------------- | -------------------------- |
| `Random`     | 4/6         | 50 % win                | 50 % win                   |
| `AlwaysWin`  | 1/6         | always win              | 50 % win                   |
| `AlwaysLose` | 1/6         | always lose             | 50 % win                   |

The box the participant chooses does not affect the outcome. The logic is in
[`src/components/GameFrame.svelte`](src/components/GameFrame.svelte) and the assignment in
[`src/routes/+page.svelte`](src/routes/+page.svelte).

### Measures

All scale items use a 1–5 Likert scale.

- **Comprehensive Thinking Styles Questionnaire** (CTSQ; Q1TS–Q24TS): four subscales of six items
  each – actively open-minded thinking, close-minded thinking, preference for intuitive thinking
  and preference for effortful thinking (`preferenceForRationalThinking` in the code). A subscale
  score is the sum of its items (range 6–30).
- **Illusory Beliefs Inventory** (IBI; Q1IBI–Q24IBI): three subscales – F1 magical beliefs
  (10 items), F2 spirituality (9 items), F3 internal state / thought-action fusion (5 items).
  A subscale score is the sum of item scores multiplied by factor loadings. This weighting is
  specific to this app; the stored raw answers allow unweighted scoring as well.

Sources of both questionnaires are listed in [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
Reversed items are scored as `6 − answer`. The scoring keys, including which items are reversed
and their weights, are in [`src/configs/thinkingStyleItems.ts`](src/configs/thinkingStyleItems.ts)
and [`src/configs/beliefInventoryItems.ts`](src/configs/beliefInventoryItems.ts). Item texts are in
[`src/locales`](src/locales).

### Scoring correction in version 1.0.0

Earlier versions scored reversed items as `5 − answer` instead of `6 − answer`. Every reversed item
was therefore one point too low, for every participant and every answer. All items are mandatory,
so the subscale scores stored in `questionnaire-scores` and `standalone-questionnaire-scores` by
those versions are shifted by a constant:

| Subscale                         | Reversed items      | Stored score minus correct score |
| -------------------------------- | ------------------- | -------------------------------- |
| Actively open-minded thinking    | 6                   | −6                               |
| Preference for rational thinking | 6                   | −6                               |
| IBI F1                           | Q7, Q8              | −1.133                           |
| IBI F2                           | Q11, 13, 15, 17, 19 | −3.178                           |
| Close-minded, intuitive, IBI F3  | none                | 0                                |

Correlations, group comparisons and other analyses that do not depend on the absolute level of a
score are unaffected. Means and comparisons between subscales are affected. Raw answers to every
item are stored in `timestamps-questionnaire`, so all data can be rescored from them.

## Data

Participants are signed in with Firebase anonymous authentication. Each visit gets a session ID.
Records are only ever appended. Every record contains `userId`, `sessionId` and `timestamp`
(milliseconds since the Unix epoch).

| Path                       | Written when                                 | Other fields                                                                      |
| -------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------- |
| `game-configs`             | the game starts                              | game configuration incl. `scenario`, `locale`                                     |
| `timestamps-game`          | every game event                             | `type` (`round`, `amuletBuy`, `amuletReject`, `leftBoxWin`, …), `round`, `repeat` |
| `game-scores`              | the game ends                                | `score`                                                                           |
| `timestamps-questionnaire` | the questionnaire starts and on every answer | `type` (`start` or `answer`), `question`, `answer`                                |
| `questionnaire-scores`     | the questionnaire ends                       | subscale scores, plus raw answers to non-scale questions keyed by question ID     |
| `standalone-*`             | as above, for `/questionnaire`               | as above                                                                          |

### Database rules

[`database.rules.json`](database.rules.json) contains the security rules. They protect the
participants' data, so publish them before collecting any data:

- Nothing can be read without access to the Firebase console, except `game-scores`. The results
  page needs it to compare the participant's score with the average and best score; it contains
  no personal data.
- Participants (signed in anonymously) can only add new records. They cannot change or delete
  existing ones.
- All other paths are closed.

Publish the rules in the Firebase console (Realtime Database → Rules) or with the
[Firebase CLI](https://firebase.google.com/docs/cli): `firebase deploy --only database`.
The console and data exports are not affected by these rules.

## Pages

| Path                     | Purpose                                                                |
| ------------------------ | ---------------------------------------------------------------------- |
| `/`                      | full experiment                                                        |
| `/questionnaire/`        | questionnaire only                                                     |
| `/result/`               | results; scores are passed in the URL so results can be shared         |
| `/questionnaire/result/` | results of the questionnaire-only version                              |
| `/mock/*`                | development pages that print data to the console instead of storing it |

Results-page URL parameters: `a`–`d` thinking-style subscales (in the order listed above),
`ibiF1`–`ibiF3` IBI subscales, `s` game score.

## Running the experiment

Requirements: Node.js 20 or later and a Firebase project.

1. In the Firebase console, create a Realtime Database, enable **Anonymous** sign-in under
   Authentication, and publish the rules from `database.rules.json` (see
   [Database rules](#database-rules)).
2. Copy `.env.example` to `.env` and fill in the web app configuration of your project.
3. Install and start:

   ```bash
   npm install
   npm run dev
   ```

Other commands:

| Command           | Description                         |
| ----------------- | ----------------------------------- |
| `npm run build`   | build the static site into `build/` |
| `npm run preview` | serve the production build locally  |
| `npm test`        | run the unit tests (scoring)        |
| `npm run check`   | type-check                          |
| `npm run lint`    | check formatting and lint           |

### Deployment

The workflow in [`.github/workflows/build.yml`](.github/workflows/build.yml) tests, builds and
deploys the site to GitHub Pages on every push to `main`. Add each variable from `.env.example` as
a repository secret and set **Settings → Pages → Source** to _GitHub Actions_.

On GitHub the site is built for `https://<user>.github.io/<repository>/`, so a fork works
without changes. For a custom domain, set the `BASE_PATH` environment variable in the workflow
(e.g. `BASE_PATH=` for the root of the domain). Local builds are served from the root.

## Adapting the experiment

| To change                               | Edit                                                                                            |
| --------------------------------------- | ----------------------------------------------------------------------------------------------- |
| rounds, points, amulet price, scenarios | `gameConfig` and `scenarios` in `src/routes/+page.svelte`                                       |
| questions and their order               | `src/configs/questions.ts`                                                                      |
| scoring keys                            | `src/configs/*Items.ts`                                                                         |
| all texts, consent, contact details     | `src/locales/*.json`                                                                            |
| e-mail address and logo in the footer   | `src/components/Footer.svelte`, `static/upol.png`                                               |
| languages                               | add a locale file and register it in `src/lib/i18n.ts` and `src/components/LanguagePick.svelte` |

## Project structure

```
src/
  routes/          pages (see above)
  components/      Svelte components: Game*, Question*, Result*, UI*
  configs/         questions, scoring keys, chart colours
  lib/
    services/      logging to Firebase (and mock versions), scoring per scale
    interfaces/    TypeScript types
    scoring.ts     scores a complete set of answers
    results.ts     results-page URL format and scale maxima
    i18n.ts        translations setup
  stores/          game and user state
  locales/         en, cs, pl texts
  firebase.ts      database access
```

## License

The source code is released under the [MIT License](LICENSE) © Michaela Vojtechovska and Markéta Muczková.

The questionnaire items and the university logo are not covered by this license. See
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for their sources.
