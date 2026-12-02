import test from 'node:test';
import assert from 'node:assert/strict';

import {
  analyzeTextMetrics,
  calculateSpeakingTime,
  calculateReadingTime,
  generateNGrams,
  stripHtmlAndMarkdown,
  removeExtraSpaces,
  toSentenceCase,
  evaluatePlatformGauges,
  evaluateFocusKeyword,
  STOP_WORDS,
  READING_SPEEDS,
} from '../dist/index.js';

test('multilingual-word-metrics core engine', async (t) => {
  await t.test('counts words, characters, sentences, and paragraphs', () => {
    const text = 'Hello world! This is a technical sentence.\n\nHere is a second paragraph.';
    const res = analyzeTextMetrics(text, 'en');
    assert.equal(res.words, 12);
    assert.equal(res.chars, text.length);
    assert.equal(res.charsNoSpaces, text.replace(/\s/g, '').length);
    assert.equal(res.paragraphs, 2);
    assert.ok(res.sentences >= 2);
  });

  await t.test('detects long sentence warnings (>25 words) and critical splits (>35 words)', () => {
    const normal = 'This is a concise, well-crafted sentence with nine words.';
    const warning =
      'Distributed systems architectures require resilient fault tolerance mechanisms, automated circuit breakers, and optimistic concurrency controls to guarantee transaction atomicity across global heterogeneous data clusters without experiencing cascading failures.';
    const critical =
      'When designing high-throughput mission-critical microservice ecosystems that handle millions of simultaneous customer requests, engineers must continuously monitor end-to-end telemetry traces, calibrate garbage collection heuristics, enforce strict API rate limiting, and architect zero-latency asynchronous event queues to eliminate single points of failure across every production environment.';

    const res = analyzeTextMetrics(`${normal} ${warning} ${critical}`, 'en');
    assert.equal(res.sentenceList.length, 3);
    assert.equal(res.sentenceList[0].isWarning, false);
    assert.equal(res.sentenceList[1].isWarning, true);
    assert.equal(res.sentenceList[1].isCritical, false);
    assert.equal(res.sentenceList[2].isCritical, true);
  });

  await t.test('calculates acoustic speaking time with punctuation pause math', () => {
    const words = Array(140).fill('word').join(' ');
    const textWithPauses = `word, word, word, word. ${words.slice(25)}!`;
    const res = calculateSpeakingTime(textWithPauses, 140, 140);
    assert.equal(res.minutes, 1);
    assert.ok(res.seconds >= 1 && res.seconds <= 3);
  });

  await t.test('calculates reading time across paces', () => {
    assert.equal(calculateReadingTime(450, READING_SPEEDS.slow).formatted, '3m 0s');
    assert.equal(calculateReadingTime(225, READING_SPEEDS.average).formatted, '1m 0s');
    assert.equal(calculateReadingTime(600, READING_SPEEDS.fast).formatted, '2m 0s');
  });

  await t.test('computes N-gram density and filters localized stop words', () => {
    const filler = Array(90).fill('system');
    const words = [
      ...filler,
      'quantum', 'computing',
      'quantum', 'computing',
      'quantum', 'computing',
      'quantum', 'computing',
      'quantum', 'computing',
    ];
    const bigrams = generateNGrams(words, 2, 'en');
    const hit = bigrams.find((b) => b.phrase === 'quantum computing');
    assert.ok(hit);
    assert.equal(hit.count, 5);
    assert.equal(hit.density, 10.0);
    assert.equal(hit.status, 'STUFFING_RISK');

    assert.ok(STOP_WORDS.ro.has('pentru'));
    const roBigrams = generateNGrams(['dezvoltare', 'și', 'optimizare', 'de', 'sisteme'], 2, 'ro');
    for (const b of roBigrams) {
      assert.ok(!b.phrase.startsWith('și ') && !b.phrase.endsWith(' și'));
      assert.ok(!b.phrase.startsWith('de ') && !b.phrase.endsWith(' de'));
    }
  });

  await t.test('strips HTML/Markdown, cleans whitespace, and evaluates gauges/keywords', () => {
    const cleaned = stripHtmlAndMarkdown('<div># Heading\nThis is **bold** with [link](https://example.com) and `code`.</div>');
    assert.ok(cleaned.includes('This is bold with link and code'));
    assert.equal(removeExtraSpaces('A   B\n\n\nC'), 'A B\n\nC');
    assert.equal(toSentenceCase('hello world. next!'), 'Hello world. Next!');

    const gauges = evaluatePlatformGauges(75, 45, 140);
    assert.equal(gauges.find((g) => g.id === 'meta_title')?.isOver, true);
    assert.equal(gauges.find((g) => g.id === 'meta_desc')?.isOver, false);

    const kw = evaluateFocusKeyword('Cloud needs cloud and cloud storage.', 'cloud', 6);
    assert.equal(kw.count, 3);
    assert.equal(kw.status, 'STUFFING_RISK');
  });
});
