# multilingual-word-metrics

Zero-dependency TypeScript engine for multilingual word/sentence segmentation (`Intl.Segmenter`), Flesch readability scoring, acoustic speaking-time pause calculation, and N-gram keyword density analysis across 7 languages (`en`, `de`, `es`, `fr`, `ro`, `pt`, `it`).

**Live Interactive Web Tool:** [Word, Character & Keyword Density Counter on ToolsMetrics](https://www.toolsmetrics.com/word-counter)

## Features

- **`Intl.Segmenter` Tokenization:** Accurate word and sentence boundaries for Latin, Romance, and Germanic scripts with regex fallback.
- **Acoustic Speaking Timer:** Computes delivery duration with natural punctuation pause weighting (`+0.25s` for commas/semicolons, `+0.60s` for sentence terminators).
- **N-Gram SEO Auditor:** Extracts 1-word, 2-word, and 3-word phrases with localized stop-word boundary filtering across 7 languages and keyword-stuffing risk alerts (`> 3.0%`).
- **Sentence Length X-Ray:** Flags warning (`> 25` words) and critical (`> 35` words) sentences.
- **1-Click Text Cleaners & Platform Gauges:** `stripHtmlAndMarkdown`, `removeExtraSpaces`, `toSentenceCase`, and length gauges for SEO meta tags, social posts, and 15-second video hooks.

## Usage

Runs natively in modern TypeScript bundlers and Node.js 22+ (with built-in TypeScript stripping):

```ts
import {
  analyzeTextMetrics,
  calculateSpeakingTime,
  calculateReadingTime,
  generateNGrams,
  evaluateFocusKeyword,
  READING_SPEEDS,
  SPEAKING_SPEEDS,
} from './src/index.ts';

const text =
  'Semantic search engines evaluate topical depth, clear structure, and concise sentences.';

const metrics = analyzeTextMetrics(text, 'en');
const reading = calculateReadingTime(metrics.words, READING_SPEEDS.average);
const speaking = calculateSpeakingTime(text, metrics.words, SPEAKING_SPEEDS.audiobook);
const bigrams = generateNGrams(metrics.wordsArray, 2, 'en');
const focus = evaluateFocusKeyword(text, 'search engines', metrics.words);

console.log({
  words: metrics.words,
  readabilityScore: metrics.readabilityScore,
  readingTime: reading.formatted,
  speakingTime: speaking.formatted,
  topBigram: bigrams[0],
  focusDensity: focus.formattedDensity,
});
```

## Running Tests

```bash
node --test tests/**/*.test.mjs
```

## License

MIT — © 2026 [Sergiu Golub](https://www.toolsmetrics.com/about)
