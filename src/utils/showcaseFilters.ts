import { ShowcaseApp, AppPart, MathSubCategory, PadletGroup, AppLinkItem } from '../types';

export function formatDisplayUrl(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

export function getAppLinks(app: ShowcaseApp): AppLinkItem[] {
  if (app.links && app.links.length > 0) {
    return app.links;
  }
  return [{ label: '열기', url: app.url }];
}

export function getAppsByCategory(apps: ShowcaseApp[], category: AppPart): ShowcaseApp[] {
  return apps.filter((app) => app.category === category);
}

export function getAppsByMathSubCategory(
  apps: ShowcaseApp[],
  subCategory: MathSubCategory
): ShowcaseApp[] {
  return apps.filter((app) => app.category === 'math-class' && app.subCategory === subCategory);
}

export function getSubCategoryResourceCount(
  apps: ShowcaseApp[],
  subCategory: MathSubCategory
): number {
  return getAppsByMathSubCategory(apps, subCategory).reduce(
    (sum, app) => sum + getAppLinks(app).length,
    0
  );
}

export function getAppsByPadletGroup(apps: ShowcaseApp[], group: PadletGroup): ShowcaseApp[] {
  return apps.filter(
    (app) =>
      app.category === 'math-class' &&
      app.subCategory === 'padlet-sandbox' &&
      app.padletGroup === group
  );
}

export function getPadletGroupResourceCount(apps: ShowcaseApp[], group: PadletGroup): number {
  return getAppsByPadletGroup(apps, group).reduce(
    (sum, app) => sum + getAppLinks(app).length,
    0
  );
}

export function filterShowcaseApps(
  apps: ShowcaseApp[],
  filterCategory: AppPart | 'all',
  searchQuery: string
): ShowcaseApp[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return apps.filter((app) => {
    if (filterCategory !== 'all' && app.category !== filterCategory) {
      return false;
    }
    if (!normalizedQuery) return true;
    return (
      app.title.toLowerCase().includes(normalizedQuery) ||
      app.shortTitle.toLowerCase().includes(normalizedQuery) ||
      app.subtitle.toLowerCase().includes(normalizedQuery) ||
      app.categoryTitle.toLowerCase().includes(normalizedQuery) ||
      (app.subCategoryTitle?.toLowerCase().includes(normalizedQuery) ?? false) ||
      (app.padletGroupTitle?.toLowerCase().includes(normalizedQuery) ?? false) ||
      app.url.toLowerCase().includes(normalizedQuery) ||
      (app.links?.some(
        (l) =>
          l.label.toLowerCase().includes(normalizedQuery) ||
          l.url.toLowerCase().includes(normalizedQuery)
      ) ?? false) ||
      app.table.targetAudience.toLowerCase().includes(normalizedQuery) ||
      app.table.aiAndDigitalTools.toLowerCase().includes(normalizedQuery) ||
      app.table.subjectArea.toLowerCase().includes(normalizedQuery) ||
      app.table.description.toLowerCase().includes(normalizedQuery) ||
      app.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
    );
  });
}

export function buildComparisonMarkdown(apps: ShowcaseApp[]): string {
  let md = `# 2026학년도 은쩡샘의 에듀테크 웹앱 종합 비교표 (총 ${apps.length}종)\n\n`;
  apps.forEach((app, idx) => {
    md += `## ${idx + 1}. ${app.title} (${app.categoryTitle})\n`;
    if (app.links && app.links.length > 0) {
      md += `- 접속 링크:\n`;
      app.links.forEach((l) => {
        md += `  * ${l.label}: ${l.url}\n`;
      });
    } else {
      md += `- URL: ${app.url}\n`;
    }
    md += `- AI & 디지털 도구: ${app.table.aiAndDigitalTools}\n`;
    md += `- 디벗 OS 지원: ${app.table.deviceOs}\n`;
    md += `- 수업 대상 (관련 단원): ${app.table.targetAudience}\n`;
    md += `- 영역: ${app.table.subjectArea}\n`;
    md += `- 수업/활동 설명: ${app.table.description}\n`;
    md += `- 핵심 특징:\n`;
    app.table.keyFeatures.forEach((kf) => {
      md += `  * ${kf}\n`;
    });
    md += `\n---\n\n`;
  });
  return md;
}
