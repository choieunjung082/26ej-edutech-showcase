import React, { useState } from 'react';
import {
  SHOWCASE_APPS,
  FOUR_SECTIONS,
  MATH_SUBCATEGORIES,
  PADLET_GROUPS,
} from './data/showcaseData';
import { ShowcaseApp, AppPart, MathSubCategory, PadletGroup } from './types';
import {
  getAppsByCategory,
  getAppsByMathSubCategory,
  getSubCategoryResourceCount,
  getAppsByPadletGroup,
  getPadletGroupResourceCount,
} from './utils/showcaseFilters';
import { Header } from './components/Header';
import { AppCard } from './components/AppCard';
import { AppDetailModal } from './components/AppDetailModal';
import { MasterComparisonTable } from './components/MasterComparisonTable';
import {
  Calculator,
  Compass,
  HeartHandshake,
  Briefcase,
  ArrowUpRight,
  ArrowLeft,
  FolderOpen,
  type LucideIcon,
} from 'lucide-react';

interface QuadrantTheme {
  icon: LucideIcon;
  border: string;
  bg: string;
  hoverBg: string;
  iconWrap: string;
  iconColor: string;
  divider: string;
  titleColor: string;
  countColor: string;
  badgeColor: string;
  itemBg: string;
}

const QUADRANT_THEMES: Record<AppPart, QuadrantTheme> = {
  // Top-Left: Purple
  'math-class': {
    icon: Calculator,
    border: 'border border-purple-200/90 hover:border-purple-400',
    bg: 'bg-gradient-to-br from-purple-50/70 via-white to-white',
    hoverBg: 'hover:from-purple-50 hover:via-purple-50/30 hover:to-white',
    iconWrap: 'bg-purple-100/80 border border-purple-200/70',
    iconColor: 'text-purple-700',
    divider: 'border-purple-200/60',
    titleColor: 'text-purple-950',
    countColor: 'text-purple-700',
    badgeColor: 'bg-purple-100 text-purple-900 border-purple-300',
    itemBg: 'bg-white border-purple-200/80 text-purple-950 hover:bg-purple-700 hover:text-white hover:border-purple-700',
  },
  // Top-Right: Blue
  transition: {
    icon: Compass,
    border: 'border border-blue-200/90 hover:border-blue-400',
    bg: 'bg-gradient-to-br from-blue-50/70 via-white to-white',
    hoverBg: 'hover:from-blue-50 hover:via-blue-50/30 hover:to-white',
    iconWrap: 'bg-blue-100/80 border border-blue-200/70',
    iconColor: 'text-blue-700',
    divider: 'border-blue-200/60',
    titleColor: 'text-blue-950',
    countColor: 'text-blue-700',
    badgeColor: 'bg-blue-100 text-blue-900 border-blue-300',
    itemBg: 'bg-white/90 border-blue-200/70 text-slate-700 group-hover:border-blue-300/90',
  },
  // Bottom-Left: Amber
  classroom: {
    icon: HeartHandshake,
    border: 'border border-amber-200/90 hover:border-amber-400',
    bg: 'bg-gradient-to-br from-amber-50/70 via-white to-white',
    hoverBg: 'hover:from-amber-50 hover:via-amber-50/30 hover:to-white',
    iconWrap: 'bg-amber-100/80 border border-amber-200/70',
    iconColor: 'text-amber-700',
    divider: 'border-amber-200/60',
    titleColor: 'text-amber-950',
    countColor: 'text-amber-700',
    badgeColor: 'bg-amber-100 text-amber-900 border-amber-300',
    itemBg: 'bg-white/90 border-amber-200/70 text-slate-700 group-hover:border-amber-300/90',
  },
  // Bottom-Right: Emerald
  'work-collab': {
    icon: Briefcase,
    border: 'border border-emerald-200/90 hover:border-emerald-400',
    bg: 'bg-gradient-to-br from-emerald-50/70 via-white to-white',
    hoverBg: 'hover:from-emerald-50 hover:via-emerald-50/30 hover:to-white',
    iconWrap: 'bg-emerald-100/80 border border-emerald-200/70',
    iconColor: 'text-emerald-700',
    divider: 'border-emerald-200/60',
    titleColor: 'text-emerald-950',
    countColor: 'text-emerald-700',
    badgeColor: 'bg-emerald-100 text-emerald-900 border-emerald-300',
    itemBg: 'bg-white/90 border-emerald-200/70 text-slate-700 group-hover:border-emerald-300/90',
  },
};

export default function App() {
  const [activeSection, setActiveSection] = useState<AppPart | null>(null);
  const [activeMathSubCategory, setActiveMathSubCategory] = useState<MathSubCategory | null>(null);
  const [activePadletGroup, setActivePadletGroup] = useState<PadletGroup | null>(null);
  const [currentTab, setCurrentTab] = useState<'home' | 'matrix'>('home');
  const [selectedApp, setSelectedApp] = useState<ShowcaseApp | null>(null);

  const selectedSectionMeta = FOUR_SECTIONS.find((s) => s.id === activeSection) ?? null;
  const selectedTheme = activeSection ? QUADRANT_THEMES[activeSection] : null;
  const sectionApps = activeSection ? getAppsByCategory(SHOWCASE_APPS, activeSection) : [];
  const activeMathSubMeta = activeMathSubCategory
    ? MATH_SUBCATEGORIES.find((s) => s.id === activeMathSubCategory) ?? null
    : null;
  const activePadletGroupMeta = activePadletGroup
    ? PADLET_GROUPS.find((g) => g.id === activePadletGroup) ?? null
    : null;

  const openHome = () => {
    setCurrentTab('home');
    setActiveSection(null);
    setActiveMathSubCategory(null);
    setActivePadletGroup(null);
  };

  const openSection = (sectionId: AppPart, mathSub: MathSubCategory | null = null) => {
    setCurrentTab('home');
    setActiveSection(sectionId);
    setActiveMathSubCategory(sectionId === 'math-class' ? mathSub : null);
    setActivePadletGroup(null);
  };

  const selectMathSubCategory = (mathSub: MathSubCategory | null) => {
    setActiveMathSubCategory(mathSub);
    setActivePadletGroup(null);
  };

  const visibleMathGroups = activeMathSubCategory
    ? MATH_SUBCATEGORIES.filter((sub) => sub.id === activeMathSubCategory)
    : MATH_SUBCATEGORIES;

  const visiblePadletGroups = activePadletGroup
    ? PADLET_GROUPS.filter((g) => g.id === activePadletGroup)
    : PADLET_GROUPS;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col text-slate-800">
      {/* Top Header */}
      <Header
        totalAppsCount={SHOWCASE_APPS.length}
        currentTab={currentTab}
        activeSection={activeSection}
        onOpenHome={openHome}
        onOpenMatrix={() => {
          setCurrentTab('matrix');
          setActiveSection(null);
          setActiveMathSubCategory(null);
          setActivePadletGroup(null);
        }}
      />

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex-1 w-full space-y-5 flex flex-col justify-between">
        {/* ========================================================= */}
        {/* VIEW 1: 2X2 CLEAN INTERACTIVE TILES GRID */}
        {/* ========================================================= */}
        {currentTab === 'home' && activeSection === null && (
          <div className="space-y-6 pt-1">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-1">
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  2026학년도 은쩡샘의 에듀테크
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  원하는 영역이나 단원을 클릭하면 수록 웹앱·활동 보드와 특징 규격 표를 바로 확인할 수 있습니다.
                </p>
              </div>
              <div className="text-xs font-semibold text-slate-500 tabular-nums whitespace-nowrap">
                4개 영역 · 총 {SHOWCASE_APPS.length}종 수록
              </div>
            </div>

            {/* 2X2 Interactive Section Tiles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
              {FOUR_SECTIONS.map((section) => {
                const apps = getAppsByCategory(SHOWCASE_APPS, section.id);
                const theme = QUADRANT_THEMES[section.id];
                const IconComponent = theme.icon;

                // Math Class Tile: 8 primary unit/activity shortcuts in a clean 2x4 grid
                if (section.id === 'math-class') {
                  return (
                    <div
                      key={section.id}
                      role="button"
                      tabIndex={0}
                      onClick={() => openSection('math-class', null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          openSection('math-class', null);
                        }
                      }}
                      className={`w-full rounded-2xl ${theme.border} ${theme.bg} ${theme.hoverBg} p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col group text-left relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-700`}
                    >
                      {/* Upper Section */}
                      <div className="w-full space-y-3">
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className={`w-11 h-11 rounded-xl ${theme.iconWrap} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}>
                              <IconComponent className={`w-5 h-5 ${theme.iconColor}`} />
                            </div>
                            <div className="min-w-0">
                              <h3 className={`text-xl sm:text-2xl font-black tracking-tight ${theme.titleColor}`}>
                                {section.title}
                              </h3>
                              <p className={`text-xs font-semibold mt-0.5 tabular-nums ${theme.countColor}`}>
                                {MATH_SUBCATEGORIES.length}개 분류 · {apps.length}종
                              </p>
                            </div>
                          </div>

                          <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-purple-700 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                        </div>

                        <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                          {section.tagline}
                        </p>
                      </div>

                      {/* Hairline Divider */}
                      <div className={`w-full border-t ${theme.divider} my-5`} />

                      {/* Lower Section: Spacious 2-Column Grid of 8 Math Subcategory Buttons */}
                      <div className="w-full grid grid-cols-2 gap-2.5">
                        {MATH_SUBCATEGORIES.map((sub) => {
                          const subCount = getSubCategoryResourceCount(SHOWCASE_APPS, sub.id);
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                openSection('math-class', sub.id);
                              }}
                              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border text-[13px] font-bold transition-colors cursor-pointer whitespace-nowrap ${theme.itemBg}`}
                            >
                              <span>{sub.title}</span>
                              <span className="text-xs font-semibold opacity-70 tabular-nums shrink-0">
                                {subCount}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => openSection(section.id)}
                    className={`w-full rounded-2xl ${theme.border} ${theme.bg} ${theme.hoverBg} p-6 sm:p-7 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer flex flex-col group text-left relative overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900`}
                  >
                    {/* Upper Section */}
                    <div className="w-full space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className={`w-11 h-11 rounded-xl ${theme.iconWrap} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105`}>
                            <IconComponent className={`w-5 h-5 ${theme.iconColor}`} />
                          </div>
                          <div className="min-w-0">
                            <h3 className={`text-xl sm:text-2xl font-black tracking-tight ${theme.titleColor}`}>
                              {section.title}
                            </h3>
                            <p className={`text-xs font-semibold mt-0.5 tabular-nums ${theme.countColor}`}>
                              {apps.length}개 웹앱
                            </p>
                          </div>
                        </div>

                        <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-slate-900 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0 mt-1" />
                      </div>

                      <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                        {section.tagline}
                      </p>
                    </div>

                    {/* Hairline Divider */}
                    <div className={`w-full border-t ${theme.divider} my-5`} />

                    {/* Lower Section: Clean Structured App List */}
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {apps.map((app) => (
                        <span
                          key={app.id}
                          className={`flex items-center px-3.5 py-2.5 rounded-xl border text-[13px] font-semibold transition-colors ${theme.itemBg}`}
                        >
                          <span className="truncate">{app.shortTitle}</span>
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW 2: FOCUSED SECTION VIEW (When a 2x2 Button is Clicked) */}
        {/* ========================================================= */}
        {currentTab === 'home' && activeSection !== null && selectedSectionMeta && selectedTheme && (
          <div className="space-y-6 animate-fade-in">
            {/* Back Button & Section Breadcrumb */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <button
                type="button"
                onClick={openHome}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 text-xs font-extrabold text-slate-800 transition-all shadow-2xs self-start cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>2×2 메인 홈으로 돌아가기</span>
              </button>

              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 flex-wrap">
                <span>2026학년도 은쩡샘의 에듀테크</span>
                <span>/</span>
                <button
                  type="button"
                  onClick={() => selectMathSubCategory(null)}
                  className={
                    activeMathSubMeta
                      ? 'text-slate-600 hover:text-purple-800 hover:underline cursor-pointer'
                      : 'text-slate-900 cursor-default'
                  }
                >
                  {selectedSectionMeta.title}
                </button>
                {activeMathSubMeta && (
                  <>
                    <span>/</span>
                    <button
                      type="button"
                      onClick={() => setActivePadletGroup(null)}
                      className={
                        activePadletGroupMeta
                          ? 'text-slate-600 hover:text-purple-800 hover:underline cursor-pointer'
                          : 'text-purple-900 cursor-default'
                      }
                    >
                      {activeMathSubMeta.title}
                    </button>
                  </>
                )}
                {activeMathSubMeta?.id === 'padlet-sandbox' && activePadletGroupMeta && (
                  <>
                    <span>/</span>
                    <span className="text-purple-900">{activePadletGroupMeta.title}</span>
                  </>
                )}
              </div>
            </div>

            {/* Section Active Banner */}
            <div className={`rounded-3xl ${selectedTheme.border} ${selectedTheme.bg} p-5 sm:p-6 shadow-xs`}>
              <div className="flex items-center justify-between gap-3 mb-2">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-2xl bg-white shadow-2xs shrink-0">
                    {React.createElement(selectedTheme.icon, { className: 'w-6 h-6 text-slate-800' })}
                  </div>
                  <div>
                    <h2 className={`text-xl sm:text-2xl font-black tracking-tight ${selectedTheme.titleColor}`}>
                      {selectedSectionMeta.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-bold text-slate-700 mt-0.5">
                      {selectedSectionMeta.subtitle}
                    </p>
                  </div>
                </div>

                <span className={`text-xs font-bold px-3 py-1 rounded-full border shrink-0 whitespace-nowrap ${selectedTheme.badgeColor}`}>
                  {activeSection === 'math-class'
                    ? `${MATH_SUBCATEGORIES.length}개 분류 · ${sectionApps.length}종`
                    : `${sectionApps.length}개 웹앱 수록`}
                </span>
              </div>

              <div className={`w-full border-t ${selectedTheme.divider} my-3`} />

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                {selectedSectionMeta.tagline}
              </p>
            </div>

            {/* Math Class: 5 Primary Unit Categories FIRST, then 세부 분류 web apps */}
            {activeSection === 'math-class' ? (
              <div className="space-y-6">
                {/* 1차 분류: 단원별 선택 바 */}
                <section aria-label={`3학년 수학 교과 ${MATH_SUBCATEGORIES.length}개 단원 분류`} className="bg-white rounded-2xl border border-purple-200 p-4 sm:p-5 shadow-2xs space-y-3.5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-extrabold text-purple-950 flex items-center gap-1.5">
                        <FolderOpen className="w-4 h-4 text-purple-600" />
                        <span>단원별 분류 선택 ({MATH_SUBCATEGORIES.length}개 영역)</span>
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        원하는 단원을 선택하면 해당 단원의 세부 웹앱과 특징 규격 표를 집중해서 볼 수 있습니다.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => selectMathSubCategory(null)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition-all self-start sm:self-auto shrink-0 cursor-pointer ${
                        activeMathSubCategory === null
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      전체 {MATH_SUBCATEGORIES.length}개 분류 보기 ({sectionApps.length})
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {MATH_SUBCATEGORIES.map((sub, index) => {
                      const subApps = getAppsByMathSubCategory(SHOWCASE_APPS, sub.id);
                      const linkCount = getSubCategoryResourceCount(SHOWCASE_APPS, sub.id);
                      const isPadletSandbox = sub.id === 'padlet-sandbox';
                      const isSelected = activeMathSubCategory === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() =>
                            selectMathSubCategory(isSelected ? null : sub.id)
                          }
                          aria-pressed={isSelected}
                          className={`rounded-xl p-3.5 border text-left transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                            isSelected
                              ? 'bg-purple-700 text-white border-purple-700 shadow-sm'
                              : 'bg-purple-50/50 hover:bg-purple-100/70 text-purple-950 border-purple-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-1.5 w-full">
                            <span
                              className={`text-[10px] font-extrabold px-1.5 py-0.5 rounded ${
                                isSelected
                                  ? 'bg-white/20 text-white'
                                  : 'bg-purple-100 text-purple-800'
                              }`}
                            >
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span
                              className={`text-[11px] font-bold ${
                                isSelected ? 'text-purple-100' : 'text-purple-700'
                              }`}
                            >
                              {isPadletSandbox ? `${linkCount}개 보드` : `${subApps.length}개 웹앱`}
                            </span>
                          </div>
                          <div>
                            <div className="text-sm font-black tracking-tight">
                              {sub.title}
                            </div>
                            <p
                              className={`text-[11px] mt-0.5 line-clamp-1 ${
                                isSelected ? 'text-purple-100' : 'text-slate-500'
                              }`}
                            >
                              {isPadletSandbox
                                ? PADLET_GROUPS.map((g) => g.title).join(' · ')
                                : subApps.map((a) => a.shortTitle).join(' · ')}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* 2차 세부 분류: 단원별 웹앱 및 샌드박스(패들렛) 활동 목록 */}
                <div className="space-y-6">
                  {visibleMathGroups.map((sub) => {
                    const subApps = getAppsByMathSubCategory(SHOWCASE_APPS, sub.id);
                    const linkCount = getSubCategoryResourceCount(SHOWCASE_APPS, sub.id);
                    const isPadletSandbox = sub.id === 'padlet-sandbox';

                    if (isPadletSandbox) {
                      return (
                        <section key={sub.id} className="space-y-4">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2 border-b border-purple-200/80">
                            <div className="flex items-center gap-2.5 flex-wrap">
                              <span className="w-1.5 h-5 rounded-full bg-purple-600 shrink-0" />
                              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                                {sub.title}
                              </h3>
                              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                                3개 활동 · {linkCount}개 보드
                              </span>
                            </div>
                            <p className="text-xs text-slate-500 font-medium">
                              {sub.description}
                            </p>
                          </div>

                          {/* 샌드박스(패들렛) 내부 분류 선택: 전체 · 토론 · 질문만들기 · 문제풀이 */}
                          <div
                            role="group"
                            aria-label="샌드박스(패들렛) 내부 분류"
                            className="bg-purple-50/60 border border-purple-200/80 rounded-2xl p-3 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <span className="text-xs font-extrabold text-purple-950 shrink-0">
                              패들렛 세부 분류
                            </span>
                            <div className="flex items-center gap-2 flex-wrap">
                              <button
                                type="button"
                                onClick={() => setActivePadletGroup(null)}
                                aria-pressed={activePadletGroup === null}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                  activePadletGroup === null
                                    ? 'bg-purple-700 text-white border-purple-700 shadow-2xs'
                                    : 'bg-white text-purple-950 border-purple-200 hover:bg-purple-100'
                                }`}
                              >
                                전체 ({linkCount}개 보드)
                              </button>
                              {PADLET_GROUPS.map((group) => {
                                const groupLinks = getPadletGroupResourceCount(SHOWCASE_APPS, group.id);
                                const isGroupSelected = activePadletGroup === group.id;
                                return (
                                  <button
                                    key={group.id}
                                    type="button"
                                    onClick={() =>
                                      setActivePadletGroup(isGroupSelected ? null : group.id)
                                    }
                                    aria-pressed={isGroupSelected}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                      isGroupSelected
                                        ? 'bg-purple-700 text-white border-purple-700 shadow-2xs'
                                        : 'bg-white text-purple-950 border-purple-200 hover:bg-purple-100'
                                    }`}
                                  >
                                    {group.title} ({groupLinks}개 보드)
                                  </button>
                                );
                              })}
                            </div>
                          </div>

                          {/* 내부 분류별 카드 그룹 (토론 / 질문만들기 / 문제풀이) */}
                          <div className="space-y-6">
                            {visiblePadletGroups.map((group) => {
                              const groupApps = getAppsByPadletGroup(SHOWCASE_APPS, group.id);
                              const groupLinks = getPadletGroupResourceCount(SHOWCASE_APPS, group.id);
                              return (
                                <div key={group.id} className="space-y-3">
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1">
                                    <div className="flex items-center gap-2">
                                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-lg bg-purple-700 text-white text-xs font-extrabold">
                                        {group.title}
                                      </span>
                                      <span className="text-xs font-bold text-slate-600">
                                        {groupApps.length}개 단원 · {groupLinks}개 보드
                                      </span>
                                    </div>
                                    <p className="text-xs text-slate-500">
                                      {group.description}
                                    </p>
                                  </div>

                                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                                    {groupApps.map((app) => (
                                      <AppCard
                                        key={app.id}
                                        app={app}
                                        onSelect={(selected) => setSelectedApp(selected)}
                                      />
                                    ))}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </section>
                      );
                    }

                    return (
                      <section key={sub.id} className="space-y-3">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 pb-2 border-b border-purple-200/80">
                          <div className="flex items-center gap-2.5">
                            <span className="w-1.5 h-5 rounded-full bg-purple-600 shrink-0" />
                            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-tight">
                              {sub.title}
                            </h3>
                            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-800">
                              세부 웹앱 {subApps.length}개
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 font-medium">
                            {sub.description}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                          {subApps.map((app) => (
                            <AppCard
                              key={app.id}
                              app={app}
                              onSelect={(selected) => setSelectedApp(selected)}
                            />
                          ))}
                        </div>
                      </section>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Other 3 Sections: Direct App Cards Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {sectionApps.map((app) => (
                  <AppCard
                    key={app.id}
                    app={app}
                    onSelect={(selected) => setSelectedApp(selected)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW 3: MASTER COMPARISON MATRIX TABLE */}
        {/* ========================================================= */}
        {currentTab === 'matrix' && (
          <MasterComparisonTable
            apps={SHOWCASE_APPS}
            onSelectApp={(app) => setSelectedApp(app)}
          />
        )}
      </main>

      {/* App Detail Modal */}
      <AppDetailModal
        app={selectedApp}
        onClose={() => setSelectedApp(null)}
      />

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-6 px-4 border-t border-slate-800 mt-10">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-semibold text-white">
            2026학년도 은쩡샘의 에듀테크
          </p>
          <div className="flex items-center gap-3 text-slate-400">
            <button
              type="button"
              onClick={openHome}
              className="hover:text-white cursor-pointer"
            >
              2×2 홈
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => {
                setCurrentTab('matrix');
                setActiveSection(null);
                setActiveMathSubCategory(null);
              }}
              className="hover:text-white cursor-pointer"
            >
              전체 특징 비교표
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
