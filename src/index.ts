/**
 * Computational Linguistics & SEO Analysis Engine
 * 100% Client-Side zero-latency text processing
 */

export interface TextMetrics {
  words: number;
  chars: number;
  charsNoSpaces: number;
  sentences: number;
  paragraphs: number;
  avgSentenceLength: number;
  avgWordLength: number;
  readabilityScore: number;
  readabilityCategory: 'very_easy' | 'easy' | 'standard' | 'complex' | 'academic';
  wordsArray: string[];
  sentenceList: SentenceBreakdown[];
}

export interface SentenceBreakdown {
  text: string;
  wordCount: number;
  isWarning: boolean; // > 25 words
  isCritical: boolean; // > 35 words
}

export interface TimingBreakdown {
  minutes: number;
  seconds: number;
  totalSeconds: number;
  formatted: string;
}

export interface NGramResult {
  phrase: string;
  count: number;
  density: number;
  formattedDensity: string;
  status: 'STUFFING_RISK' | 'OPTIMAL' | 'NORMAL';
}

export type ReadingSpeedPace = 'slow' | 'average' | 'fast';
export type SpeakingSpeedPace = 'presentation' | 'audiobook' | 'fast_hook';

export const READING_SPEEDS: Record<ReadingSpeedPace, number> = {
  slow: 150,     // Technical / Study
  average: 225,  // Blog / Article
  fast: 300      // Skimming
};

export const SPEAKING_SPEEDS: Record<SpeakingSpeedPace, number> = {
  presentation: 110, // Keynote / Presentation
  audiobook: 140,    // Podcast / Audiobook / Voiceover
  fast_hook: 170     // Short-Form Video / TikTok / Reels Hook
};

// Comprehensive Stop Words sets for the 7 supported locales
export const STOP_WORDS: Record<string, Set<string>> = {
  en: new Set([
    'a', 'about', 'above', 'after', 'again', 'against', 'all', 'am', 'an', 'and', 'any', 'are', 'aren',
    'as', 'at', 'be', 'because', 'been', 'before', 'being', 'below', 'between', 'both', 'but', 'by',
    'can', 'could', 'did', 'do', 'does', 'doing', 'down', 'during', 'each', 'few', 'for', 'from',
    'further', 'had', 'has', 'have', 'having', 'he', 'her', 'here', 'hers', 'herself', 'him', 'himself',
    'his', 'how', 'i', 'if', 'in', 'into', 'is', 'it', 'its', 'itself', 'just', 'me', 'more', 'most',
    'my', 'myself', 'no', 'nor', 'not', 'now', 'of', 'off', 'on', 'once', 'only', 'or', 'other',
    'our', 'ours', 'ourselves', 'out', 'over', 'own', 'same', 'she', 'should', 'so', 'some', 'such',
    'than', 'that', 'the', 'their', 'theirs', 'them', 'themselves', 'then', 'there', 'these', 'they',
    'this', 'those', 'through', 'to', 'too', 'under', 'until', 'up', 'very', 'was', 'wasn', 'we',
    'were', 'what', 'when', 'where', 'which', 'while', 'who', 'whom', 'why', 'with', 'won', 'would',
    'you', 'your', 'yours', 'yourself', 'yourselves'
  ]),
  ro: new Set([
    'si', 'și', 'de', 'la', 'in', 'în', 'cu', 'pe', 'pentru', 'din', 'un', 'o', 'nu', 'ca', 'sa', 'să',
    'ce', 'care', 'al', 'a', 'ai', 'ale', 'alei', 'prin', 'spre', 'sub', 'peste', 'despre', 'daca', 'dacă',
    'mai', 'dar', 'iar', 'sau', 'ori', 'fie', 'este', 'sunt', 'era', 'fost', 'fi', 'am', 'are', 'avem',
    'aveți', 'au', 'voi', 'vei', 'va', 'vom', 'veți', 'vor', 'meu', 'mea', 'mei', 'mele', 'tau', 'ta',
    'tai', 'tale', 'nostru', 'noastra', 'noastră', 'nostri', 'noștri', 'noastre', 'vostru', 'voastra',
    'voastră', 'vostri', 'voștri', 'voastre', 'lor', 'acest', 'aceasta', 'această', 'acești', 'aceste',
    'acel', 'acea', 'acei', 'acele', 'tot', 'toata', 'toată', 'toți', 'toate', 'mult', 'multa', 'multă',
    'mulți', 'multe', 'putin', 'puțin', 'putina', 'puțină', 'puțini', 'puține', 'cat', 'cât', 'cata',
    'câtă', 'cati', 'câți', 'cate', 'câte', 'atat', 'atât', 'atata', 'atâtă', 'atatia', 'atâția', 'asa',
    'așa', 'dupa', 'după', 'catre', 'către', 'intre', 'între', 'pana', 'până', 'fara', 'fără', 'cum',
    'cand', 'când', 'unde', 'deci', 'desi', 'deși', 'nici', 'chiar', 'astfel', 'doar', 'numai'
  ]),
  de: new Set([
    'aber', 'alle', 'allem', 'allen', 'aller', 'alles', 'als', 'also', 'am', 'an', 'ander', 'andere',
    'anderem', 'anderen', 'anderer', 'anderes', 'anderm', 'andern', 'anderr', 'anders', 'auch', 'auf',
    'aus', 'bei', 'beide', 'beiden', 'beider', 'beides', 'beim', 'bereits', 'bis', 'da', 'dabei',
    'dadurch', 'dafür', 'dagegen', 'daher', 'damit', 'danach', 'dann', 'daran', 'darauf', 'daraus',
    'darin', 'das', 'dass', 'daß', 'dein', 'deine', 'deinem', 'deinen', 'deiner', 'deines', 'dem',
    'demselben', 'den', 'denen', 'denn', 'denselben', 'der', 'derer', 'derselbe', 'derselben', 'des',
    'deshalb', 'desselben', 'dessen', 'dich', 'die', 'dies', 'diese', 'dieselbe', 'dieselben', 'diesem',
    'diesen', 'dieser', 'dieses', 'dir', 'doch', 'dort', 'durch', 'ein', 'eine', 'einem', 'einen',
    'einer', 'eines', 'einige', 'einigen', 'einiger', 'einiges', 'einmal', 'er', 'es', 'etwas', 'euch',
    'euer', 'eure', 'eurem', 'euren', 'eurer', 'eures', 'für', 'gegen', 'gewesen', 'hab', 'habe',
    'haben', 'hat', 'hatte', 'hatten', 'hier', 'hin', 'hinter', 'ich', 'ihm', 'ihn', 'ihnen', 'ihr',
    'ihre', 'ihrem', 'ihren', 'ihrer', 'ihres', 'im', 'in', 'indem', 'ins', 'ist', 'jede', 'jedem',
    'jeden', 'jeder', 'jedes', 'jene', 'jenem', 'jenen', 'jener', 'jenes', 'jetzt', 'kann', 'kannst',
    'können', 'könnte', 'machen', 'man', 'manche', 'manchem', 'manchen', 'mancher', 'manches', 'mein',
    'meine', 'meinem', 'meinen', 'meiner', 'meines', 'mit', 'muss', 'musste', 'nach', 'nicht', 'nichts',
    'noch', 'nun', 'nur', 'oder', 'ohne', 'sehr', 'sein', 'seine', 'seinem', 'seinen', 'seiner',
    'seines', 'selbst', 'sich', 'sie', 'sind', 'so', 'solche', 'solchem', 'solchen', 'solcher',
    'solches', 'soll', 'sollte', 'sondern', 'sonst', 'über', 'um', 'und', 'uns', 'unser', 'unsere',
    'unserem', 'unseren', 'unserer', 'unseres', 'unter', 'viel', 'vom', 'von', 'vor', 'war', 'waren',
    'warst', 'was', 'weg', 'weil', 'weiter', 'weitere', 'weiteren', 'weiterer', 'weiteres', 'welche',
    'welchem', 'welchen', 'welcher', 'welches', 'wenn', 'wer', 'werde', 'werden', 'wie', 'wieder',
    'will', 'wir', 'wird', 'wirst', 'wo', 'wolle', 'wollte', 'zu', 'zum', 'zur', 'zwar', 'zwischen'
  ]),
  es: new Set([
    'a', 'al', 'algo', 'algunas', 'algunos', 'ante', 'antes', 'como', 'con', 'contra', 'cual', 'cuando',
    'de', 'del', 'desde', 'donde', 'durante', 'e', 'el', 'ella', 'ellas', 'ellos', 'en', 'entre',
    'era', 'erais', 'eran', 'eras', 'eres', 'es', 'esa', 'esas', 'ese', 'eso', 'esos', 'esta',
    'estaba', 'estabais', 'estaban', 'estabas', 'estad', 'estada', 'estadas', 'estado', 'estados',
    'estamos', 'estando', 'estar', 'estaremos', 'estará', 'estarán', 'estarás', 'estaré', 'estaréis',
    'estaría', 'estaríais', 'estaríamos', 'estarían', 'estarías', 'estas', 'este', 'estemos', 'esto',
    'estos', 'estoy', 'estuve', 'estuviera', 'estuvierais', 'estuvieran', 'estuvieras', 'estuvieron',
    'estuviese', 'estuvieseis', 'estuviesen', 'estuvieses', 'estuvimos', 'estuviste', 'estuvisteis',
    'estuviéramos', 'estuviésemos', 'estuvo', 'está', 'estábamos', 'estáis', 'están', 'estás', 'esté',
    'estéis', 'estén', 'estés', 'fue', 'fuera', 'fuerais', 'fueran', 'fueras', 'fueron', 'fuese',
    'fueseis', 'fuesen', 'fueses', 'fui', 'fuimos', 'fuiste', 'fuisteis', 'fuéramos', 'fuésemos',
    'ha', 'habida', 'habidas', 'habido', 'habidos', 'habiendo', 'habremos', 'habrá', 'habrán', 'habrás',
    'habré', 'habréis', 'habría', 'habríais', 'habríamos', 'habrían', 'habrías', 'habéis', 'había',
    'habíais', 'habíamos', 'habían', 'habías', 'han', 'has', 'hasta', 'hay', 'haya', 'hayamos',
    'hayan', 'hayas', 'hayáis', 'he', 'hemos', 'hube', 'hubiera', 'hubierais', 'hubieran', 'hubieras',
    'hubieron', 'hubiese', 'hubieseis', 'hubiesen', 'hubieses', 'hubimos', 'hubiste', 'hubisteis',
    'hubiéramos', 'hubiésemos', 'hubo', 'la', 'las', 'le', 'les', 'lo', 'los', 'me', 'mi', 'mis',
    'mucho', 'muchos', 'muy', 'más', 'mía', 'mías', 'mío', 'míos', 'nada', 'ni', 'no', 'nos',
    'nosotras', 'nosotros', 'nuestra', 'nuestras', 'nuestro', 'nuestros', 'o', 'os', 'otra', 'otras',
    'otro', 'otros', 'para', 'pero', 'poco', 'por', 'porque', 'que', 'quien', 'quienes', 'qué',
    'se', 'sea', 'seamos', 'sean', 'seas', 'seremos', 'será', 'serán', 'serás', 'seré', 'seréis',
    'sería', 'seríais', 'seríamos', 'serían', 'serías', 'seáis', 'sido', 'siendo', 'sin', 'sobre',
    'sois', 'somos', 'son', 'soy', 'su', 'sus', 'suya', 'suyas', 'suyo', 'suyos', 'sí', 'también',
    'tanto', 'te', 'tendremos', 'tendrá', 'tendrán', 'tendrás', 'tendré', 'tendréis', 'tendría',
    'tendríais', 'tendríamos', 'tendrían', 'tendrías', 'tened', 'tenemos', 'tenga', 'tengamos',
    'tengan', 'tengas', 'tengo', 'tengáis', 'tenida', 'tenidas', 'tenido', 'tenidos', 'teniendo',
    'tenéis', 'tenía', 'teníais', 'teníamos', 'tenían', 'tenías', 'ti', 'tiene', 'tienen', 'tienes',
    'todo', 'todos', 'tu', 'tus', 'tuve', 'tuviera', 'tuvierais', 'tuvieran', 'tuvieras', 'tuvieron',
    'tuviese', 'tuvieseis', 'tuviesen', 'tuvieses', 'tuvimos', 'tuviste', 'tuvisteis', 'tuviéramos',
    'tuviésemos', 'tuvo', 'tuya', 'tuyas', 'tuyo', 'tuyos', 'un', 'una', 'unas', 'uno', 'unos',
    'vosotras', 'vosotros', 'vuestra', 'vuestras', 'vuestro', 'vuestros', 'y', 'ya'
  ]),
  fr: new Set([
    'a', 'ai', 'aie', 'aient', 'aies', 'ait', 'alors', 'as', 'au', 'aucun', 'aura', 'aurai', 'auraient',
    'aurais', 'aurait', 'auras', 'aurez', 'auriez', 'aurions', 'aurons', 'auront', 'aussi', 'autre',
    'aux', 'avaient', 'avais', 'avait', 'avant', 'avec', 'avez', 'aviez', 'avions', 'avoir', 'avons',
    'ayant', 'ayez', 'ayons', 'bon', 'car', 'ce', 'ceci', 'cela', 'ces', 'cet', 'cette', 'd', 'dans',
    'de', 'des', 'du', 'elle', 'en', 'encore', 'es', 'est', 'et', 'eu', 'eue', 'eues', 'eurent',
    'eus', 'eusse', 'eussent', 'eusses', 'eussiez', 'eussions', 'eut', 'eux', 'eûmes', 'eût', 'eûtes',
    'faire', 'fais', 'faisez', 'fait', 'faites', 'fois', 'font', 'furent', 'fus', 'fusse', 'fussent',
    'fusses', 'fussiez', 'fussions', 'fut', 'fûmes', 'fût', 'fûtes', 'ici', 'il', 'ils', 'j', 'je',
    'juste', 'l', 'la', 'le', 'les', 'leur', 'leurs', 'lui', 'm', 'ma', 'maintenant', 'mais', 'me',
    'meme', 'même', 'mes', 'moi', 'moins', 'mon', 'mot', 'n', 'ne', 'ni', 'nommés', 'nos', 'notre',
    'nous', 'nouveau', 'on', 'ont', 'ont', 'ou', 'où', 'par', 'parce', 'pas', 'peut', 'peu', 'plupart',
    'pour', 'pourquoi', 'qu', 'quand', 'que', 'quel', 'quelle', 'quelles', 'quels', 'qui', 'sa', 'sans',
    'se', 'sera', 'serai', 'seraient', 'serais', 'serait', 'seras', 'serez', 'seriez', 'serions',
    'serons', 'seront', 'ses', 'seulement', 'si', 'sien', 'son', 'sont', 'sous', 'sois', 'soit',
    'soient', 'soyez', 'soyons', 'suis', 'sur', 't', 'ta', 'tandis', 'te', 'tellement', 'tels',
    'tes', 'toi', 'ton', 'tous', 'tout', 'trop', 'tu', 'un', 'une', 'valeur', 'voie', 'voient',
    'vont', 'votre', 'vous', 'vu', 'y'
  ]),
  it: new Set([
    'a', 'ad', 'agli', 'ai', 'al', 'all', 'alla', 'alle', 'allo', 'anche', 'ancora', 'avendo', 'aver',
    'avere', 'avete', 'aveva', 'avevamo', 'avevano', 'avevate', 'avevi', 'avevo', 'avrai', 'avranno',
    'avrà', 'avrebbe', 'avrebbero', 'avrei', 'avremmo', 'avremo', 'avreste', 'avresti', 'avrete',
    'avuto', 'c', 'che', 'chi', 'ci', 'coi', 'col', 'come', 'con', 'contro', 'cui', 'da', 'dagli',
    'dai', 'dal', 'dall', 'dalla', 'dalle', 'dallo', 'degli', 'dei', 'del', 'dell', 'della', 'delle',
    'dello', 'di', 'dopo', 'dove', 'e', 'ed', 'era', 'erano', 'eravate', 'eravamo', 'eri', 'ero',
    'essendo', 'faccia', 'fanno', 'fatto', 'fece', 'fecero', 'fino', 'gli', 'ha', 'hai', 'hanno',
    'ho', 'i', 'il', 'in', 'invece', 'io', 'l', 'la', 'le', 'lei', 'li', 'lo', 'loro', 'lui', 'ma',
    'me', 'mi', 'mia', 'mie', 'miei', 'mio', 'molto', 'ne', 'negli', 'nei', 'nel', 'nell', 'nella',
    'nelle', 'nello', 'noi', 'non', 'nostra', 'nostre', 'nostri', 'nostro', 'o', 'od', 'oltre',
    'ora', 'per', 'perché', 'più', 'poco', 'prima', 'quale', 'quali', 'quando', 'quanto', 'quasi',
    'quella', 'quelle', 'quelli', 'quello', 'questa', 'queste', 'questi', 'questo', 's', 'sarai',
    'saranno', 'sarà', 'sarebbe', 'sarebbero', 'sarei', 'saremmo', 'saremo', 'sareste', 'saresti',
    'sarete', 'se', 'sei', 'senza', 'si', 'sia', 'siamo', 'siano', 'siate', 'siete', 'solo', 'sono',
    'sopra', 'sotto', 'sta', 'stai', 'stando', 'stanno', 'stare', 'stata', 'state', 'stati', 'stato',
    'stava', 'stavamo', 'stavano', 'stavate', 'stavi', 'stavo', 'su', 'sua', 'sue', 'sui', 'sul',
    'sull', 'sulla', 'sulle', 'sullo', 'suo', 'suoi', 'ti', 'tra', 'tramite', 'tre', 'tu', 'tua',
    'tue', 'tuo', 'tuoi', 'tutta', 'tutte', 'tutti', 'tutto', 'un', 'una', 'uno', 'va', 'vai',
    'vanno', 'vi', 'voi', 'vostra', 'vostre', 'vostri', 'vostro'
  ]),
  pt: new Set([
    'a', 'ao', 'aos', 'aquela', 'aquelas', 'aquele', 'aqueles', 'aquilo', 'as', 'até', 'com', 'como',
    'da', 'das', 'de', 'dela', 'delas', 'dele', 'deles', 'depois', 'do', 'dos', 'e', 'ela', 'elas',
    'ele', 'eles', 'em', 'entre', 'era', 'eram', 'essa', 'essas', 'esse', 'esses', 'esta', 'estamos',
    'estas', 'estava', 'estavam', 'este', 'esteja', 'estejam', 'estejamos', 'estes', 'esteve',
    'estive', 'estivemos', 'estiver', 'estivera', 'estiveram', 'estiverem', 'estivermos', 'estivesse',
    'estivessem', 'estivéssemos', 'estiveste', 'estivestes', 'estou', 'está', 'estávamos', 'estão',
    'eu', 'foi', 'fomos', 'for', 'fora', 'foram', 'forem', 'formos', 'fosse', 'fossem', 'fui',
    'fússemos', 'haja', 'hajam', 'hajamos', 'havemos', 'havia', 'hei', 'houve', 'houvemos', 'houver',
    'houvera', 'houveram', 'houverei', 'houverem', 'houveremos', 'houveria', 'houveriam', 'houveríamos',
    'houverá', 'houverão', 'houvesse', 'houvessem', 'houvéramos', 'houvéssemos', 'há', 'hão', 'isso',
    'isto', 'já', 'lhe', 'lhes', 'mais', 'mas', 'me', 'mesmo', 'meu', 'meus', 'minha', 'minhas',
    'muito', 'na', 'nas', 'nem', 'no', 'nos', 'nossa', 'nossas', 'nosso', 'nossos', 'num', 'numa',
    'não', 'nós', 'o', 'os', 'ou', 'para', 'pela', 'pelas', 'pelo', 'pelos', 'por', 'qual', 'quando',
    'que', 'quem', 'se', 'seja', 'sejam', 'sejamos', 'sem', 'ser', 'serei', 'seremos', 'seria',
    'seriam', 'será', 'serão', 'seríamos', 'seu', 'seus', 'só', 'também', 'te', 'tem', 'temos',
    'tenha', 'tenham', 'tenhamos', 'tenho', 'ter', 'terei', 'teremos', 'teria', 'teriam', 'terá',
    'terão', 'teríamos', 'teu', 'teus', 'teve', 'tinha', 'tinham', 'tive', 'tivemos', 'tiver',
    'tivera', 'tiveram', 'tiverem', 'tivermos', 'tivesse', 'tivessem', 'tivéssemos', 'tiveste',
    'tivestes', 'tínhamos', 'tu', 'tua', 'tuas', 'um', 'uma', 'você', 'vocês', 'vos', 'à', 'às', 'é', 'éramos'
  ])
};

/**
 * Native Intl.Segmenter multilingual word, sentence and character extractor
 */
export function analyzeTextMetrics(text: string, locale: string = 'en'): TextMetrics {
  if (!text || !text.trim()) {
    return {
      words: 0,
      chars: text ? text.length : 0,
      charsNoSpaces: 0,
      sentences: 0,
      paragraphs: 0,
      avgSentenceLength: 0,
      avgWordLength: 0,
      readabilityScore: 100,
      readabilityCategory: 'very_easy',
      wordsArray: [],
      sentenceList: []
    };
  }

  const chars = text.length;
  const charsNoSpaces = text.replace(/\s/g, '').length;

  // Extract real words using browser native Intl.Segmenter
  let wordsArray: string[] = [];
  if (typeof Intl !== 'undefined' && (Intl as any).Segmenter) {
    try {
      const wordSegmenter = new (Intl as any).Segmenter(locale, { granularity: 'word' });
      for (const segment of wordSegmenter.segment(text)) {
        if (segment.isWordLike) {
          wordsArray.push(segment.segment.toLowerCase());
        }
      }
    } catch {
      wordsArray = text.toLowerCase().match(/[\p{L}\p{N}_-]+/gu) || [];
    }
  } else {
    wordsArray = text.toLowerCase().match(/[\p{L}\p{N}_-]+/gu) || [];
  }

  // Sentence breakdown with native segmenter or robust regex
  const sentenceList: SentenceBreakdown[] = [];
  if (typeof Intl !== 'undefined' && (Intl as any).Segmenter) {
    try {
      const sentenceSegmenter = new (Intl as any).Segmenter(locale, { granularity: 'sentence' });
      for (const seg of sentenceSegmenter.segment(text)) {
        const raw = seg.segment.trim();
        if (raw.length > 0) {
          const sWords = raw.toLowerCase().match(/[\p{L}\p{N}_-]+/gu) || [];
          const wCount = sWords.length;
          sentenceList.push({
            text: seg.segment,
            wordCount: wCount,
            isWarning: wCount > 25 && wCount <= 35,
            isCritical: wCount > 35
          });
        }
      }
    } catch {
      // Fallback
      extractSentencesRegex(text, sentenceList);
    }
  } else {
    extractSentencesRegex(text, sentenceList);
  }

  const sentences = sentenceList.length || (wordsArray.length > 0 ? 1 : 0);
  const paragraphs = text.split(/\n+/).filter((p) => p.trim().length > 0).length;

  const totalWords = wordsArray.length;
  const avgSentenceLength = sentences > 0 ? Math.round((totalWords / sentences) * 10) / 10 : 0;
  const avgWordLength = totalWords > 0 ? Math.round((charsNoSpaces / totalWords) * 10) / 10 : 0;

  // Estimate syllables for readability calculation
  const totalSyllables = estimateTotalSyllables(wordsArray, locale);
  const avgSyllablesPerWord = totalWords > 0 ? totalSyllables / totalWords : 1;

  // Flesch Reading Ease multilingual adaptation
  // Score = 206.835 - (1.015 * ASL) - (84.6 * ASW)
  let readabilityScore = 100;
  if (totalWords > 5 && sentences > 0) {
    const rawScore = 206.835 - (1.015 * avgSentenceLength) - (84.6 * avgSyllablesPerWord);
    readabilityScore = Math.max(0, Math.min(100, Math.round(rawScore)));
  }

  let readabilityCategory: TextMetrics['readabilityCategory'] = 'standard';
  if (readabilityScore >= 90) readabilityCategory = 'very_easy';
  else if (readabilityScore >= 70) readabilityCategory = 'easy';
  else if (readabilityScore >= 50) readabilityCategory = 'standard';
  else if (readabilityScore >= 30) readabilityCategory = 'complex';
  else readabilityCategory = 'academic';

  return {
    words: totalWords,
    chars,
    charsNoSpaces,
    sentences,
    paragraphs,
    avgSentenceLength,
    avgWordLength,
    readabilityScore,
    readabilityCategory,
    wordsArray,
    sentenceList
  };
}

function extractSentencesRegex(text: string, sentenceList: SentenceBreakdown[]) {
  // Regex splitting by sentence terminators while capturing trailing whitespace
  const rawMatches = text.match(/[^.!?\n]+(?:[.!?]+|\n+|$)/g) || [];
  for (const match of rawMatches) {
    const trimmed = match.trim();
    if (trimmed.length > 0) {
      const words = trimmed.toLowerCase().match(/[\p{L}\p{N}_-]+/gu) || [];
      const wCount = words.length;
      sentenceList.push({
        text: match,
        wordCount: wCount,
        isWarning: wCount > 25 && wCount <= 35,
        isCritical: wCount > 35
      });
    }
  }
}

/**
 * Syllable estimator supporting Romance and Germanic vowels
 */
function estimateTotalSyllables(words: string[], _locale: string): number {
  let count = 0;
  for (const word of words) {
    const cleaned = word.toLowerCase().replace(/[^a-zäöüàáâãéèêíïóôõúçșțîăâ]/g, '');
    if (cleaned.length <= 3) {
      count += 1;
      continue;
    }
    const vowelGroups = cleaned.match(/[aeiouyäöüàáâãéèêíïóôõúîăâ]+/g);
    count += vowelGroups ? Math.max(1, vowelGroups.length) : 1;
  }
  return count;
}

/**
 * Acoustic Pacing & Pause Timer
 * Adds +0.25s for commas/semicolons and +0.60s for periods/paragraphs
 */
export function calculateSpeakingTime(text: string, wordCount: number, wpm: number = 140): TimingBreakdown {
  if (wordCount === 0 || !text) {
    return { minutes: 0, seconds: 0, totalSeconds: 0, formatted: '00:00' };
  }

  const baseSeconds = (wordCount / wpm) * 60;
  const shortPauses = (text.match(/[,;:]/g) || []).length; // +0.25s
  const longPauses = (text.match(/[.!?\n]/g) || []).length; // +0.60s

  const totalSeconds = Math.round(baseSeconds + shortPauses * 0.25 + longPauses * 0.60);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const mm = String(minutes).padStart(2, '0');
  const ss = String(seconds).padStart(2, '0');

  return {
    minutes,
    seconds,
    totalSeconds,
    formatted: `${mm}:${ss}`
  };
}

/**
 * Reading Time Calculation based on WPM
 */
export function calculateReadingTime(wordCount: number, wpm: number = 225): TimingBreakdown {
  if (wordCount === 0) {
    return { minutes: 0, seconds: 0, totalSeconds: 0, formatted: '0m 0s' };
  }

  const totalSeconds = Math.max(1, Math.round((wordCount / wpm) * 60));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  let formatted = '';
  if (minutes > 0) {
    formatted = `${minutes}m ${seconds}s`;
  } else {
    formatted = `${seconds}s`;
  }

  return {
    minutes,
    seconds,
    totalSeconds,
    formatted
  };
}

/**
 * N-Gram SEO Density & Stuffing Engine
 * Generates 1-word, 2-word, and 3-word n-grams with stop-word boundary filters
 * and keyword stuffing risk alerts (> 3.0% density).
 */
export function generateNGrams(wordsArray: string[], n: number = 2, locale: string = 'en'): NGramResult[] {
  const counts: Record<string, number> = {};
  const totalWords = wordsArray.length;
  if (totalWords < n || totalWords === 0) return [];

  const langKey = locale.toLowerCase().slice(0, 2);
  const stopWordsSet = STOP_WORDS[langKey] || STOP_WORDS.en;

  for (let i = 0; i <= totalWords - n; i++) {
    const slice = wordsArray.slice(i, i + n);

    // For 1-word: filter out stop words and short particles (< 3 characters)
    if (n === 1 && (stopWordsSet.has(slice[0]) || slice[0].length < 3)) {
      continue;
    }

    // For 2-3 word phrases: filter out phrases that start or end with a stop word
    if (n > 1 && (stopWordsSet.has(slice[0]) || stopWordsSet.has(slice[slice.length - 1]))) {
      continue;
    }

    const phrase = slice.join(' ');
    counts[phrase] = (counts[phrase] || 0) + 1;
  }

  const entries = Object.entries(counts);
  if (entries.length === 0) return [];

  // Sort by frequency descending, then alphabetically for deterministic output
  const sorted = entries.sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return a[0].localeCompare(b[0]);
  });

  // Prioritize repeating phrases (count > 1) when present.
  // If there are at least 2 repeating phrases, focus on repeating ones.
  // Otherwise, include the top non-stop-word phrases (count >= 1) so the auditor
  // displays meaningful n-grams instead of showing an empty table when valid text is present.
  const repeating = sorted.filter(([_, count]) => count > 1);
  const chosen = (n === 1 || repeating.length >= 2) ? (repeating.length > 0 ? repeating.slice(0, 10) : sorted.slice(0, 10)) : sorted.slice(0, 10);

  return chosen.map(([phrase, count]) => {
    const rawDensity = ((count * n) / totalWords) * 100;
    const density = Math.round(rawDensity * 100) / 100;
    const isStuffing = count > 1 && density > 3.0;
    const isOptimal = density >= 0.8 && density <= 3.0;
    return {
      phrase,
      count,
      density,
      formattedDensity: density.toFixed(2) + '%',
      status: isStuffing ? 'STUFFING_RISK' : isOptimal ? 'OPTIMAL' : 'NORMAL'
    };
  });
}

/**
 * Target / Focus Keyword evaluation
 */
export interface FocusKeywordMetrics {
  keyword: string;
  count: number;
  density: number;
  formattedDensity: string;
  status: 'STUFFING_RISK' | 'OPTIMAL' | 'NORMAL' | 'EMPTY';
}

export function evaluateFocusKeyword(
  text: string,
  targetKeyword: string,
  totalWords: number
): FocusKeywordMetrics {
  const kw = targetKeyword.trim().toLowerCase();
  if (!kw || totalWords === 0) {
    return {
      keyword: '',
      count: 0,
      density: 0,
      formattedDensity: '0.00%',
      status: 'EMPTY'
    };
  }

  const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(^|\\P{L})${escaped}(\\P{L}|$)`, 'gui');
  const matches = text.toLowerCase().match(regex) || [];
  const count = matches.length;

  const kwWordsCount = kw.split(/\s+/).filter(Boolean).length || 1;
  const rawDensity = ((count * kwWordsCount) / totalWords) * 100;
  const density = Math.round(rawDensity * 100) / 100;

  return {
    keyword: kw,
    count,
    density,
    formattedDensity: density.toFixed(2) + '%',
    status: density > 3.0 ? 'STUFFING_RISK' : density >= 0.8 ? 'OPTIMAL' : 'NORMAL'
  };
}

/**
 * 1-Click Micro-Cleaners
 */
export function stripHtmlAndMarkdown(rawText: string): string {
  return rawText
    // Remove HTML tags first
    .replace(/<[^>]*>?/gm, ' ')
    // Remove markdown links [text](url) -> text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    // Remove markdown image syntax ![alt](url) -> empty
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, '')
    // Remove code fences and inline ticks
    .replace(/```[\s\S]*?```/g, '')
    .replace(/`([^`]+)`/g, '$1')
    // Remove bold/italic markers
    .replace(/[*_]{1,3}([^*_]+)[*_]{1,3}/g, '$1')
    // Remove blockquotes & headers (#, >) anywhere they lead a word or line
    .replace(/(^|\s)[#>]+\s*/g, '$1')
    // Collapse extra spaces
    .replace(/[ \t]+/g, ' ')
    .trim();
}

export function removeExtraSpaces(rawText: string): string {
  return rawText
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

export function toSentenceCase(rawText: string): string {
  // Lowercase all, then capitalize after sentence boundaries (. ! ? \n)
  const lower = rawText.toLowerCase();
  return lower.replace(/(^\s*[\p{L}]|[.!?\n]\s*[\p{L}])/gu, (c) => c.toUpperCase());
}

export function toUpperCase(rawText: string): string {
  return rawText.toUpperCase();
}

export function toLowerCase(rawText: string): string {
  return rawText.toLowerCase();
}

/**
 * Platform gauge limits
 */
export interface PlatformGauge {
  id: string;
  max: number;
  current: number;
  percent: number;
  isOver: boolean;
  isOptimal: boolean;
  unit: 'chars' | 'words';
}

export function evaluatePlatformGauges(
  chars: number,
  words: number,
  speakingWpm: number
): PlatformGauge[] {
  // Video hook: first 15 seconds words budget
  const videoHook15sLimit = Math.max(15, Math.round((speakingWpm / 60) * 15));

  const gauges = [
    { id: 'meta_title', max: 60, current: chars, optimalMin: 40, optimalMax: 60, unit: 'chars' as const },
    { id: 'meta_desc', max: 160, current: chars, optimalMin: 120, optimalMax: 160, unit: 'chars' as const },
    { id: 'twitter_post', max: 280, current: chars, optimalMin: 180, optimalMax: 280, unit: 'chars' as const },
    { id: 'linkedin_post', max: 3000, current: chars, optimalMin: 800, optimalMax: 3000, unit: 'chars' as const },
    { id: 'video_hook', max: videoHook15sLimit, current: words, optimalMin: 20, optimalMax: videoHook15sLimit, unit: 'words' as const }
  ];

  return gauges.map((g) => {
    const percent = Math.min(100, Math.round((g.current / g.max) * 100));
    const isOver = g.current > g.max;
    const isOptimal = g.current >= g.optimalMin && g.current <= g.max;
    return {
      id: g.id,
      max: g.max,
      current: g.current,
      percent,
      isOver,
      isOptimal,
      unit: g.unit
    };
  });
}
