import test from 'node:test';
import assert from 'node:assert/strict';
import { SHOWCASE_APPS, FOUR_SECTIONS, MATH_SUBCATEGORIES, PADLET_GROUPS } from '../data/showcaseData';
import {
  formatDisplayUrl,
  getAppLinks,
  getAppsByCategory,
  getAppsByMathSubCategory,
  getSubCategoryResourceCount,
  getAppsByPadletGroup,
  getPadletGroupResourceCount,
  filterShowcaseApps,
  buildComparisonMarkdown,
} from './showcaseFilters';

const EXPECTED_URLS = [
  'https://mathmon-quest.lovable.app',
  'https://factorization.lovable.app',
  'https://tooning.io/board/ginhgtyexv/1574441549',
  'https://graphofaparabola2015.lovable.app',
  'https://date-marketer.lovable.app',
  'https://fake-statistics.lovable.app',
  'https://circle-a-imulation.lovable.app',
  'https://classroom.amplify.com/collection/6b17d4803147c48d9f90fb9c?utm_campaign=share&utm_content=collection&lang=ko',
  // 토론 (3)
  'https://padlet.com/lovecej131/padlet-s02430lejq00ehks45jk',
  'https://padlet.com/coolsh6/310-py5mqfy97wp3tram',
  'https://padlet.com/coolsh6/309-mat1zovstqmcmrm0',
  // 질문만들기 (2)
  'https://padlet.com/coolsh6/2-0-mwq26z4dvzq6fu0a',
  'https://padlet.com/coolsh6/1-0-2-t5edc1f8f0lnotjf',
  // 문제풀이 (16)
  'https://padlet.com/coolsh6/2-306-ras87naicr390i44',
  'https://padlet.com/coolsh6/2-308-nalzu9jyzw2u60jj',
  'https://padlet.com/coolsh6/1-3-8-6epxrksp93l9bcbk',
  'https://padlet.com/coolsh6/1-3-10-qaprin9ve91obas8',
  'https://padlet.com/coolsh6/1-3-7-ehx6y7avmrpvcf8c',
  'https://padlet.com/coolsh6/1-3-9-2913mft1395d07n0',
  'https://padlet.com/coolsh6/1-3-6-us3m3joxmx7ihqia',
  'https://padlet.com/lovecej131/306-tbbblqe5wstygd9b',
  'https://padlet.com/lovecej131/309-670zeqt3j5x3fss0',
  'https://padlet.com/lovecej131/308-5cwye9yj5fagmr23',
  'https://padlet.com/lovecej131/310-8iqr6437eiigaopo',
  'https://padlet.com/lovecej131/3-9-kn86k3cy5zc2c9j3',
  'https://padlet.com/lovecej131/3-8-egm38d8xnyvn4xmp',
  'https://padlet.com/lovecej131/3-7-nwzfgm2z70q2o4y2',
  'https://padlet.com/lovecej131/3-6-d3go3gx3asje7e00',
  'https://padlet.com/lovecej131/3-10-vq77orit10wmwbmg',
  // 전환기 / 학급경영 / 업무협업 (12)
  'https://march-math-mistake-map.lovable.app',
  'https://function-art-garden.lovable.app',
  'https://rolling-paper-30820.lovable.app',
  'https://jd20260918.lovable.app',
  'https://jdms26-308.lovable.app',
  'https://morning-26308.lovable.app',
  'https://classroom-26308.lovable.app',
  'https://jd-garden.lovable.app',
  'https://jd26-hs-info-session.lovable.app',
  'https://jd26-3-ccea.lovable.app',
  'http://joo.is/jd26-3rd',
  'https://jd26-personal-statement-studio.lovable.app',
];

test('contains all 41 requested live URLs across 28 showcase entries', () => {
  assert.equal(SHOWCASE_APPS.length, 28);
  assert.equal(FOUR_SECTIONS.length, 4);

  const allUrls = new Set(
    SHOWCASE_APPS.flatMap((a) => getAppLinks(a).map((item) => item.url))
  );
  assert.equal(allUrls.size, 41);

  for (const expectedUrl of EXPECTED_URLS) {
    assert.ok(allUrls.has(expectedUrl), `Missing URL: ${expectedUrl}`);
  }
});

test('category counts match 2026 4-section breakdown (16 / 2 / 5 / 5)', () => {
  assert.equal(getAppsByCategory(SHOWCASE_APPS, 'math-class').length, 16);
  assert.equal(getAppsByCategory(SHOWCASE_APPS, 'transition').length, 2);
  assert.equal(getAppsByCategory(SHOWCASE_APPS, 'classroom').length, 5);
  assert.equal(getAppsByCategory(SHOWCASE_APPS, 'work-collab').length, 5);
});

test('math-class has 8 subcategories with 샌드박스(패들렛) grouped into 토론·질문만들기·문제풀이', () => {
  assert.deepEqual(
    MATH_SUBCATEGORIES.map((s) => s.title),
    [
      '1학기(수와대수)',
      '인수분해',
      '근의공식',
      '이차함수그래프',
      '통계',
      '원의 성질',
      '데스모스',
      '샌드박스(패들렛)',
    ]
  );

  assert.equal(getAppsByMathSubCategory(SHOWCASE_APPS, 'padlet-sandbox').length, 8);
  assert.equal(getSubCategoryResourceCount(SHOWCASE_APPS, 'padlet-sandbox'), 21);

  assert.deepEqual(
    PADLET_GROUPS.map((g) => g.title),
    ['토론', '질문만들기', '문제풀이']
  );
  assert.equal(getPadletGroupResourceCount(SHOWCASE_APPS, 'discussion'), 3);
  assert.equal(getPadletGroupResourceCount(SHOWCASE_APPS, 'question-making'), 2);
  assert.equal(getPadletGroupResourceCount(SHOWCASE_APPS, 'problem-solving'), 16);
  assert.equal(getAppsByPadletGroup(SHOWCASE_APPS, 'problem-solving').length, 4);
});

test('formatDisplayUrl strips both http and https protocols cleanly', () => {
  assert.equal(formatDisplayUrl('http://joo.is/jd26-3rd'), 'joo.is/jd26-3rd');
  assert.equal(
    formatDisplayUrl('https://morning-26308.lovable.app/'),
    'morning-26308.lovable.app'
  );
});

test('filterShowcaseApps filters accurately by category, Korean keywords, and multi-link labels', () => {
  const transitionOnly = filterShowcaseApps(SHOWCASE_APPS, 'transition', '');
  assert.equal(transitionOnly.length, 2);

  const sandboxSearch = filterShowcaseApps(SHOWCASE_APPS, 'math-class', '샌드박스(패들렛)');
  assert.equal(sandboxSearch.length, 8);

  const discussionSearch = filterShowcaseApps(SHOWCASE_APPS, 'math-class', '원탁회의');
  assert.equal(discussionSearch.length, 1);
  assert.equal(discussionSearch[0].id, 'padlet-discussion-circle');

  const questionSearch = filterShowcaseApps(SHOWCASE_APPS, 'math-class', '질문만들기');
  assert.equal(questionSearch.length, 2);

  const morningSearch = filterShowcaseApps(SHOWCASE_APPS, 'all', '아깨문');
  assert.equal(morningSearch.length, 1);
  assert.equal(morningSearch[0].id, 'morning-26308');
});

test('buildComparisonMarkdown includes all 28 entries and nested Padlet URLs', () => {
  const md = buildComparisonMarkdown(SHOWCASE_APPS);
  assert.ok(md.includes('2026학년도 은쩡샘의 에듀테크'));
  assert.ok(md.includes('총 28종'));
  assert.ok(md.includes('https://padlet.com/lovecej131/3-10-vq77orit10wmwbmg'));
  assert.ok(md.includes('https://padlet.com/coolsh6/1-0-2-t5edc1f8f0lnotjf'));
});
