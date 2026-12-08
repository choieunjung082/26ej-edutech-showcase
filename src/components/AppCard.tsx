import React, { useState } from 'react';
import { ShowcaseApp } from '../types';
import { formatDisplayUrl } from '../utils/showcaseFilters';
import { AppFeatureTableCard } from './AppFeatureTableCard';
import {
  ExternalLink,
  Maximize2,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface Props {
  app: ShowcaseApp;
  onSelect: (app: ShowcaseApp) => void;
}

export const AppCard: React.FC<Props> = ({ app, onSelect }) => {
  const [showTableInline, setShowTableInline] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyLink = (e: React.MouseEvent) => {
    e.stopPropagation();
    const textToCopy =
      app.links && app.links.length > 0
        ? app.links.map((l) => `${l.label}: ${l.url}`).join('\n')
        : app.url;
    navigator.clipboard.writeText(textToCopy);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between overflow-hidden group">
      {/* Card Header */}
      <div className={`p-5 bg-gradient-to-br ${app.themeColor.bg} border-b border-slate-150`}>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${app.themeColor.badgeBg}`}>
            <span>{app.subCategoryTitle ?? app.categoryTitle}</span>
            <span className="text-slate-400">·</span>
            <span>{app.badge}</span>
          </span>

          <button
            type="button"
            onClick={handleCopyLink}
            aria-label={`${app.shortTitle} 웹앱 링크 복사`}
            className="text-slate-500 hover:text-slate-800 p-1.5 rounded-md hover:bg-white/80 transition-colors cursor-pointer"
            title={app.links && app.links.length > 0 ? '전체 반 링크 복사' : '웹앱 링크 복사'}
          >
            {copiedLink ? (
              <Check className="w-3.5 h-3.5 text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-900 transition-colors tracking-tight">
          {app.title}
        </h3>
        <p className="text-xs text-slate-600 mt-1 leading-snug font-medium line-clamp-2">
          {app.subtitle}
        </p>

        {/* Live URL Link bar or Multi-Class Padlet Link Grid */}
        {app.links && app.links.length > 0 ? (
          <div className="mt-3 bg-white/85 backdrop-blur-xs p-2.5 rounded-lg border border-slate-200/70 space-y-1.5">
            <div className="text-[11px] font-bold text-slate-600">
              학급별 패들렛 바로가기 ({app.links.length}개 보드)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {app.links.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 hover:border-indigo-600 font-bold text-[11px] transition-colors shadow-2xs"
                >
                  <span>{item.label}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="mt-3 flex items-center justify-between bg-white/80 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-slate-200/70 text-xs">
            <span className="font-mono text-slate-600 truncate max-w-[220px] text-[11px]">
              {formatDisplayUrl(app.url)}
            </span>
            <a
              href={app.url}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 font-bold text-indigo-600 hover:text-indigo-800 hover:underline shrink-0 text-xs ml-2"
            >
              <span>열기</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        )}
      </div>

      {/* Card Body: Feature Table Highlights */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Quick specs pill-free metadata */}
          <div className="grid grid-cols-2 gap-2 text-xs mb-3.5 pb-3.5 border-b border-slate-100">
            <div>
              <span className="text-slate-400 block text-[10px] font-semibold">수업 대상</span>
              <span className="font-semibold text-slate-800 line-clamp-1">{app.table.targetAudience.split('(')[0]}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] font-semibold">도구 / AI</span>
              <span className="font-semibold text-slate-800 line-clamp-1">{app.table.aiAndDigitalTools}</span>
            </div>
            <div className="col-span-2">
              <span className="text-slate-400 block text-[10px] font-semibold">교육과정 영역</span>
              <span className="font-medium text-slate-700">{app.table.subjectArea}</span>
            </div>
          </div>

          {/* Description snippet */}
          <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-4">
            {app.table.description}
          </p>

          {/* Key Features preview */}
          <div className="space-y-1.5 mb-4">
            <span className="text-[11px] font-bold text-slate-800 block">핵심 특징 4대 포인트:</span>
            {app.table.keyFeatures.slice(0, 3).map((feat, idx) => {
              const colonIndex = feat.indexOf(':');
              const head = colonIndex !== -1 ? feat.slice(0, colonIndex) : feat;
              return (
                <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-600">
                  <span className="text-indigo-500 font-bold shrink-0">•</span>
                  <span className="line-clamp-1">
                    <strong className="text-slate-900 font-medium">{head}</strong>
                  </span>
                </div>
              );
            })}
          </div>

          {/* Inline Table Toggle */}
          {showTableInline && (
            <div className="mt-3 mb-4 animate-fade-in">
              <AppFeatureTableCard
                table={app.table}
                title={app.title}
                url={app.url}
                compact
              />
            </div>
          )}
        </div>

        {/* Card Actions */}
        <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
          <button
            onClick={() => onSelect(app)}
            className="w-full py-2 px-3 rounded-lg bg-slate-900 hover:bg-indigo-950 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-2xs"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span>특징 표 전체보기</span>
          </button>

          <div className="flex items-center justify-between text-[11px]">
            <button
              onClick={() => setShowTableInline(!showTableInline)}
              className="text-slate-500 hover:text-slate-800 font-medium flex items-center gap-1 transition-colors py-1"
            >
              {showTableInline ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span>표 접기</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span>카드 내 표 펼치기</span>
                </>
              )}
            </button>

            <a
              href={app.url}
              target="_blank"
              rel="noreferrer"
              className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1"
            >
              <span>{app.links && app.links.length > 0 ? '대표 보드 열기' : '실제 사이트 바로가기'}</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
