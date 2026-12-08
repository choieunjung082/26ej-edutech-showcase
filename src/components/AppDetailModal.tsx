import React, { useEffect, useState } from 'react';
import { ShowcaseApp } from '../types';
import { AppFeatureTableCard } from './AppFeatureTableCard';
import {
  X,
  ExternalLink,
  Copy,
  Check,
  Lightbulb,
  Monitor,
  ClipboardCheck,
  FileText,
  BookOpen,
} from 'lucide-react';

interface Props {
  app: ShowcaseApp | null;
  onClose: () => void;
}

export const AppDetailModal: React.FC<Props> = ({ app, onClose }) => {
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (!app) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [app, onClose]);

  if (!app) return null;

  const handleCopyLink = () => {
    const textToCopy =
      app.links && app.links.length > 0
        ? app.links.map((l) => `${l.label}: ${l.url}`).join('\n')
        : app.url;
    navigator.clipboard.writeText(textToCopy);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={app.title}
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-fade-in"
    >
      <div
        className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className={`p-5 sm:p-6 bg-gradient-to-r ${app.themeColor.bg} border-b border-slate-200 flex items-start justify-between gap-4`}>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${app.themeColor.badgeBg}`}>
                {app.subCategoryTitle ? `${app.categoryTitle} · ${app.subCategoryTitle}` : app.categoryTitle}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                2026학년도 은쩡샘의 에듀테크
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {app.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 font-medium">
              {app.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-800 hover:bg-white/80 transition-colors shrink-0 cursor-pointer"
            title="닫기 (ESC)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Quick Actions Bar */}
        <div className="px-5 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
          {app.links && app.links.length > 0 ? (
            <div className="flex items-center justify-between gap-3 flex-wrap w-full">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-slate-500 font-semibold mr-1">학급별 보드:</span>
                {app.links.map((item) => (
                  <a
                    key={item.url}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white hover:bg-indigo-600 text-indigo-700 hover:text-white border border-indigo-200 hover:border-indigo-600 font-bold transition-colors shadow-2xs"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                ))}
              </div>
              <button
                type="button"
                onClick={handleCopyLink}
                className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer shrink-0"
              >
                {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? '전체 복사됨' : '전체 주소 복사'}</span>
              </button>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-slate-500 font-semibold">웹앱 주소:</span>
                <span className="font-mono text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200 break-all">
                  {app.url}
                </span>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedLink ? '복사됨' : '주소 복사'}</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={app.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-indigo-950 text-white font-bold transition-all shadow-2xs"
                >
                  <span>실제 웹앱 바로가기</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          {/* Official Feature Specification Table */}
          <div>
            <div className="flex items-center justify-between mb-2.5 gap-2">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-indigo-600" />
                <span>공식 특징 규격 표 (Specification Table)</span>
              </h3>
              <span className="text-xs text-slate-500">
                교과 진도표 &amp; 수업지도안 표준 서식
              </span>
            </div>

            <AppFeatureTableCard
              table={app.table}
              title={app.title}
              url={app.url}
            />
          </div>

          {/* Teacher's Pedagogical Guide Box */}
          <div className="bg-slate-50 rounded-xl p-4 sm:p-5 border border-slate-200 space-y-3.5">
            <h4 className="text-xs sm:text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-amber-500" />
              <span>은쩡샘의 교실 수업 &amp; 평가 연계 가이드</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="bg-white p-3.5 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800 flex items-center gap-1.5 mb-1.5">
                  <BookOpen className="w-4 h-4 text-blue-600" />
                  <span>수업·활동 운영 시나리오</span>
                </span>
                <p className="text-slate-600 leading-relaxed">
                  {app.teacherGuide.lessonScenario}
                </p>
              </div>

              <div className="bg-white p-3.5 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800 flex items-center gap-1.5 mb-1.5">
                  <Monitor className="w-4 h-4 text-emerald-500" />
                  <span>디벗(웨일북/크롬북) 팁</span>
                </span>
                <p className="text-slate-600 leading-relaxed">
                  {app.teacherGuide.debeotTip}
                </p>
              </div>

              <div className="bg-white p-3.5 rounded-lg border border-slate-200">
                <span className="font-bold text-slate-800 flex items-center gap-1.5 mb-1.5">
                  <ClipboardCheck className="w-4 h-4 text-purple-500" />
                  <span>생기부 세특 / 평가 기록 팁</span>
                </span>
                <p className="text-slate-600 leading-relaxed">
                  {app.teacherGuide.evaluationTip}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-100/80 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <span>2026학년도 은쩡샘의 에듀테크 아카이브</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-white border border-slate-300 rounded-lg font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
