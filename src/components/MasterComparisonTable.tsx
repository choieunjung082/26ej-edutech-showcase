import React, { useState } from 'react';
import { ShowcaseApp, AppPart } from '../types';
import { FOUR_SECTIONS } from '../data/showcaseData';
import {
  buildComparisonMarkdown,
  filterShowcaseApps,
  formatDisplayUrl,
  getAppsByCategory,
} from '../utils/showcaseFilters';
import {
  Table2,
  ExternalLink,
  Printer,
  Search,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Maximize2,
} from 'lucide-react';

interface Props {
  apps: ShowcaseApp[];
  onSelectApp: (app: ShowcaseApp) => void;
}

const FILTER_BUTTON_STYLES: Record<AppPart, { active: string; inactive: string }> = {
  'math-class': {
    active: 'bg-purple-600 text-white',
    inactive: 'bg-purple-50 text-purple-900 hover:bg-purple-100',
  },
  transition: {
    active: 'bg-blue-600 text-white',
    inactive: 'bg-blue-50 text-blue-900 hover:bg-blue-100',
  },
  classroom: {
    active: 'bg-amber-600 text-white',
    inactive: 'bg-amber-50 text-amber-900 hover:bg-amber-100',
  },
  'work-collab': {
    active: 'bg-emerald-600 text-white',
    inactive: 'bg-emerald-50 text-emerald-900 hover:bg-emerald-100',
  },
};

export const MasterComparisonTable: React.FC<Props> = ({ apps, onSelectApp }) => {
  const [filterPart, setFilterPart] = useState<AppPart | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedAll, setCopiedAll] = useState(false);
  const [expandedAppId, setExpandedAppId] = useState<string | null>(null);

  const filteredApps = filterShowcaseApps(apps, filterPart, searchQuery);

  const handleCopyMarkdown = () => {
    const md = buildComparisonMarkdown(filteredApps);
    navigator.clipboard.writeText(md);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Table Controls Header */}
      <div className="p-5 border-b border-slate-200 bg-slate-50/80 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <Table2 className="w-5 h-5 text-indigo-600" />
            <h3 className="text-base sm:text-lg font-bold text-slate-900">
              2026학년도 은쩡샘의 에듀테크 전수 비교 마스터 표
            </h3>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
              총 {filteredApps.length}개 웹앱
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            각 웹앱의 사용 AI/디지털 도구, 지원 디벗 OS, 수업·활동 대상, 교육과정 영역 및 4대 핵심 특징을 일목요연하게 비교합니다.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-wrap no-print">
          <button
            type="button"
            onClick={handleCopyMarkdown}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-all shadow-2xs cursor-pointer"
          >
            {copiedAll ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">마크다운 복사됨</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>전체 표 마크다운 복사</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-all shadow-2xs cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>표 인쇄 / PDF 저장</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="p-4 border-b border-slate-100 bg-white flex flex-col sm:flex-row items-center justify-between gap-3 no-print">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto scrollbar-none pb-1 sm:pb-0">
          <button
            type="button"
            onClick={() => setFilterPart('all')}
            className={`px-2.5 py-1.5 text-xs rounded-md font-semibold transition-all shrink-0 cursor-pointer ${
              filterPart === 'all'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            전체 ({apps.length})
          </button>
          {FOUR_SECTIONS.map((section) => {
            const count = getAppsByCategory(apps, section.id).length;
            const style = FILTER_BUTTON_STYLES[section.id];
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setFilterPart(section.id)}
                className={`px-2.5 py-1.5 text-xs rounded-md font-semibold transition-all shrink-0 cursor-pointer ${
                  filterPart === section.id ? style.active : style.inactive
                }`}
              >
                {section.title} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64 shrink-0">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="웹앱명, 단원, 도구, 기능 검색..."
            aria-label="웹앱 검색"
            className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Table Container */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 uppercase tracking-wider text-[11px]">
              <th className="p-3 w-10 text-center">No.</th>
              <th className="p-3 w-52">웹앱명 / 접속 링크</th>
              <th className="p-3 w-40">AI &amp; 디지털 도구</th>
              <th className="p-3 w-48">수업·활동 대상</th>
              <th className="p-3 w-32">교과 / 업무 영역</th>
              <th className="p-3 min-w-[260px]">수업·활동 설명 및 핵심 특징</th>
              <th className="p-3 w-28 text-center no-print">상세 / 실행</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {filteredApps.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-10 text-center text-slate-500 text-xs">
                  검색 조건에 맞는 웹앱이 없습니다. 다른 키워드나 영역을 선택해 보세요.
                </td>
              </tr>
            ) : (
              filteredApps.map((app, idx) => {
                const isExpanded = expandedAppId === app.id;
                return (
                  <tr
                    key={app.id}
                    className={`hover:bg-slate-50/80 transition-colors ${idx % 2 === 1 ? 'bg-slate-50/30' : ''}`}
                  >
                    <td className="p-3 text-center font-bold text-slate-500 align-top">
                      {idx + 1}
                    </td>
                    <td className="p-3 align-top">
                      <div className="font-bold text-slate-900 text-sm leading-snug">{app.title}</div>
                      <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">{app.subtitle}</div>
                      <div className="mt-2">
                        {app.links && app.links.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {app.links.map((item) => (
                              <a
                                key={item.url}
                                href={item.url}
                                target="_blank"
                                rel="noreferrer"
                                title={item.url}
                                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-indigo-50 hover:bg-indigo-100 text-[10px] font-bold text-indigo-700 border border-indigo-200"
                              >
                                <span>{item.label}</span>
                                <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                              </a>
                            ))}
                          </div>
                        ) : (
                          <a
                            href={app.url}
                            target="_blank"
                            rel="noreferrer"
                            title={app.url}
                            className="inline-flex items-center gap-1 text-[11px] font-mono text-indigo-600 hover:text-indigo-800 hover:underline max-w-full"
                          >
                            <span className="truncate max-w-[175px]">{formatDisplayUrl(app.url)}</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </a>
                        )}
                      </div>
                      <div className="mt-1.5">
                        <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold border ${app.themeColor.badgeBg}`}>
                          {app.subCategoryTitle ? `${app.categoryTitle} · ${app.subCategoryTitle}` : app.categoryTitle}
                        </span>
                      </div>
                    </td>

                    <td className="p-3 align-top font-medium text-slate-800">
                      <div className="text-slate-900 font-semibold leading-snug">{app.table.aiAndDigitalTools}</div>
                      <div className="text-[11px] text-slate-500 mt-1.5 leading-snug">
                        <span className="font-semibold text-slate-700">디벗 OS: </span>
                        {app.table.deviceOs}
                      </div>
                    </td>

                    <td className="p-3 align-top text-slate-800 font-medium leading-relaxed">
                      {app.table.targetAudience}
                    </td>

                    <td className="p-3 align-top text-slate-700 leading-snug">
                      <span className="font-semibold text-slate-900">{app.table.subjectArea}</span>
                    </td>

                    <td className="p-3 align-top text-slate-700 leading-relaxed">
                      <p className={`text-slate-600 ${!isExpanded ? 'line-clamp-2' : ''}`}>
                        {app.table.description}
                      </p>

                      <div className="mt-2 pt-2 border-t border-slate-100">
                        <div className="font-bold text-[11px] text-slate-900 mb-1 flex items-center justify-between gap-2">
                          <span>4대 핵심 특징:</span>
                          <button
                            type="button"
                            onClick={() => setExpandedAppId(isExpanded ? null : app.id)}
                            className="text-[10px] font-semibold text-indigo-600 hover:underline flex items-center gap-0.5 no-print cursor-pointer shrink-0"
                          >
                            {isExpanded ? (
                              <>
                                <span>요약 접기</span>
                                <ChevronUp className="w-3 h-3" />
                              </>
                            ) : (
                              <>
                                <span>전체 특징 펼치기</span>
                                <ChevronDown className="w-3 h-3" />
                              </>
                            )}
                          </button>
                        </div>

                        <ul className="space-y-1 text-[11px] text-slate-600">
                          {app.table.keyFeatures.slice(0, isExpanded ? 4 : 2).map((feat, fIdx) => (
                            <li key={fIdx} className="flex items-start gap-1">
                              <span className="text-indigo-500 font-bold shrink-0">•</span>
                              <span className={!isExpanded ? 'line-clamp-1' : ''}>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </td>

                    <td className="p-3 align-top text-center no-print">
                      <button
                        type="button"
                        onClick={() => onSelectApp(app)}
                        className="w-full inline-flex items-center justify-center gap-1 px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-md font-bold text-xs transition-all border border-indigo-200 cursor-pointer whitespace-nowrap"
                      >
                        <Maximize2 className="w-3 h-3" />
                        <span>상세보기</span>
                      </button>

                      <a
                        href={app.url}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full mt-1.5 inline-flex items-center justify-center gap-1 px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md font-medium text-[11px] transition-all whitespace-nowrap"
                      >
                        <span>{app.links && app.links.length > 0 ? '대표 보드 열기' : '실제 앱 열기'}</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
