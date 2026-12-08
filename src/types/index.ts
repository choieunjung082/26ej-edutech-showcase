export type AppPart = 'math-class' | 'transition' | 'classroom' | 'work-collab';

export type MathSubCategory =
  | 'semester1-algebra'
  | 'factorization'
  | 'quadratic-formula'
  | 'quadratic-graph'
  | 'statistics'
  | 'circle-properties'
  | 'desmos'
  | 'padlet-sandbox';

export type PadletGroup = 'discussion' | 'question-making' | 'problem-solving';

export interface AppLinkItem {
  label: string;
  url: string;
}

export interface AppFeatureTable {
  aiAndDigitalTools: string;
  deviceOs: string;
  targetAudience: string;
  subjectArea: string;
  description: string;
  keyFeatures: string[];
}

export interface TeacherGuide {
  lessonScenario: string;
  debeotTip: string;
  evaluationTip: string;
}

export interface ShowcaseApp {
  id: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: AppPart;
  categoryTitle: string;
  subCategory?: MathSubCategory;
  subCategoryTitle?: string;
  padletGroup?: PadletGroup;
  padletGroupTitle?: string;
  url: string;
  links?: AppLinkItem[];
  badge: string;
  themeColor: {
    bg: string;
    border: string;
    text: string;
    badgeBg: string;
    accent: string;
  };
  table: AppFeatureTable;
  teacherGuide: TeacherGuide;
  tags: string[];
}
