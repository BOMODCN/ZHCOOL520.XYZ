import { useEffect, useState } from 'react';
import { FiAlertTriangle, FiArrowUpRight, FiLock, FiX } from 'react-icons/fi';

/**
 * 站点迁移公告弹窗（全站统一风格）
 * @param {string} badge        顶部小标签
 * @param {string} title        标题
 * @param {string} subtitle     标题下方说明
 * @param {ReactNode} description 正文内容
 * @param {string} domain       新域名完整地址
 * @param {string} domainText   新域名显示文本
 * @param {string} goLabel      前往按钮文案
 * @param {string} footnote     底部小字
 * @param {boolean} goDisabled  新域名是否暂不可用（如备案中）
 * @param {string} goDisabledLabel 不可用时的按钮文案
 * @param {string} domainNote   新域名说明文字
 */
export default function MigrationNotice({
  badge = '站点迁移通知',
  title,
  subtitle,
  description,
  domain,
  domainText,
  goLabel = '立即前往',
  footnote = '也可以继续留在本站浏览，页面内容暂不受影响',
  goDisabled = false,
  goDisabledLabel = '备案中，暂不可访问',
  domainNote = '新域名 · 支持 www 访问',
}) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => { if (e.key === 'Escape') setOpen(false); };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6" role="presentation">
      {/* 遮罩 */}
      <div
        className="absolute inset-0 bg-slate-900/40 dark:bg-black/70 backdrop-blur-md"
        style={{ animation: 'tz-notice-fade 0.3s ease-out both' }}
        onClick={() => setOpen(false)}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="tz-migration-title"
        className="relative w-full max-w-[27rem] max-h-[92vh] overflow-y-auto"
        style={{ animation: 'tz-notice-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both' }}
      >
        {/* 柔和光晕 */}
        <div
          aria-hidden="true"
          className="absolute -inset-4 rounded-[32px] bg-gradient-to-br from-indigo-500/25 via-violet-500/20 to-purple-500/25 blur-2xl pointer-events-none"
          style={{ animation: 'tz-notice-breathe 4s ease-in-out infinite' }}
        />

        <div className="relative liquid-glass rounded-3xl overflow-hidden shadow-2xl">
          {/* 顶部渐变条 */}
          <div className="h-1 bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-400" />

          <div className="p-6 sm:p-8">
            <button
              onClick={() => setOpen(false)}
              aria-label="关闭通知"
              className="absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center text-neutral-400 hover:text-indigo-500 hover:bg-indigo-500/10 transition-colors duration-200"
            >
              <FiX size={18} />
            </button>

            <div className="flex items-center gap-2 mb-5">
              <span className="relative flex w-2.5 h-2.5">
                <span className="absolute inset-0 rounded-full bg-indigo-500" style={{ animation: 'tz-notice-ping 1.8s ease-out infinite' }} />
                <span className="relative w-2.5 h-2.5 rounded-full bg-indigo-500" />
              </span>
              <span className="text-xs font-semibold tracking-[0.15em] text-indigo-500 dark:text-indigo-400">{badge}</span>
            </div>

            <div className="flex items-start gap-4 mb-5">
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 blur-md opacity-50" />
                <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-lg">
                  <FiAlertTriangle size={26} />
                </div>
              </div>
              <div>
                <h2 id="tz-migration-title" className="text-xl sm:text-2xl font-bold gradient-text leading-tight">
                  {title}
                </h2>
                {subtitle && <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">{subtitle}</p>}
              </div>
            </div>

            <div className="rounded-2xl liquid-glass-light px-4 py-3 mb-5">
              <p className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
                {description}
              </p>
            </div>

            <div className="rounded-2xl liquid-glass-light p-4 mb-5">
              <div className="text-[11px] font-semibold text-neutral-500 dark:text-neutral-400 mb-1.5 flex items-center gap-1.5">
                <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 font-bold">
                  <FiLock size={11} /> HTTPS
                </span>
                {domainNote}
              </div>
              {goDisabled ? (
                <div className="inline-flex items-center gap-1.5 text-base sm:text-lg font-bold text-neutral-400 dark:text-neutral-500 break-all">
                  {domainText}
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-neutral-200/80 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400">
                    ICP 备案中
                  </span>
                </div>
              ) : (
                <a
                  href={domain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-base sm:text-lg font-bold gradient-text break-all hover:opacity-80 transition-opacity duration-200"
                >
                  {domainText}
                  <FiArrowUpRight size={18} className="text-violet-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              )}
            </div>

            <div className="flex flex-col-reverse sm:flex-row gap-3">
              <button
                onClick={() => setOpen(false)}
                className="btn-outline flex-1 justify-center text-sm py-3"
              >
                留在本站
              </button>
              {goDisabled ? (
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title={goDisabledLabel}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-neutral-200/80 text-neutral-400 dark:bg-neutral-800/80 dark:text-neutral-500 cursor-not-allowed select-none"
                >
                  <FiLock size={15} />
                  {goDisabledLabel}
                </button>
              ) : (
                <a
                  href={domain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary flex-1 justify-center text-sm py-3"
                >
                  {goLabel}
                  <FiArrowUpRight size={16} />
                </a>
              )}
            </div>

            {footnote && (
              <p className="text-center text-[11px] text-neutral-400 dark:text-neutral-500 mt-3">
                {footnote}
              </p>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes tz-notice-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes tz-notice-in {
          from { opacity: 0; transform: translateY(24px) scale(0.94); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes tz-notice-breathe {
          0%, 100% { opacity: 0.55; }
          50% { opacity: 0.95; }
        }
        @keyframes tz-notice-ping {
          0% { transform: scale(1); opacity: 0.9; }
          80%, 100% { transform: scale(2.4); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
