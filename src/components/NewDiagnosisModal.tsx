import { X, ExternalLink, MessageSquare, Sparkles } from 'lucide-react';
import { useEffect } from 'react';

interface NewDiagnosisModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: string;
  stockCode: string;
  stockName: string;
  stockPrice: string;
  priceChange: string;
  onLineConversion: () => void;
  isStreaming?: boolean;
  isConnecting?: boolean;
}

export default function NewDiagnosisModal({
  isOpen,
  onClose,
  analysis,
  stockCode,
  stockName,
  stockPrice,
  priceChange,
  onLineConversion,
  isStreaming = false,
  isConnecting = false,
}: NewDiagnosisModalProps) {
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      document.body.setAttribute('data-modal-open', 'true');

      return () => {
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        document.body.style.overflow = '';
        document.body.removeAttribute('data-modal-open');
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm" style={{ touchAction: 'none' }}>
      <div className="relative w-full max-w-2xl max-h-[95vh] bg-gradient-to-br from-slate-900 to-blue-900 rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden border border-blue-600/30" style={{ touchAction: 'auto' }}>
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-cyan-600/10 pointer-events-none"></div>

        <div className="relative sticky top-0 bg-gradient-to-r from-blue-600 to-cyan-600 px-3 py-2 sm:px-5 sm:py-3 flex items-center justify-between border-b border-blue-500/30 backdrop-blur-sm z-10">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="bg-white/20 p-1 sm:p-1.5 rounded-lg backdrop-blur-sm">
              <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div>
              <h2 className="text-sm sm:text-lg md:text-xl font-bold text-white">AI分析完了</h2>
              <p className="text-[10px] sm:text-xs text-blue-100 hidden sm:block">モメンタム分析・リアルタイムデータ・AIロジック</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 sm:p-2 hover:bg-white/20 rounded-lg transition-colors backdrop-blur-sm"
            aria-label="閉じる"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
          </button>
        </div>

        <div className="relative overflow-y-auto max-h-[calc(95vh-180px)] sm:max-h-[calc(95vh-200px)] px-3 py-3 sm:px-5 sm:py-4 space-y-3 sm:space-y-4">
          </div>

          <div className="relative bg-gradient-to-br from-slate-800/60 to-blue-900/60 backdrop-blur-xl rounded-lg sm:rounded-xl p-4 sm:p-5 border border-cyan-600/30 overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 sm:w-48 sm:h-48 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 sm:w-36 sm:h-36 bg-gradient-to-tr from-blue-500/10 to-cyan-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 space-y-2 sm:space-y-3">
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400" />
                <h3 className="text-sm sm:text-base font-bold text-cyan-300">LINE でさらに詳しい分析を</h3>
              </div>

              <div className="bg-slate-900/50 rounded-lg p-3 sm:p-4 border border-blue-700/30 backdrop-blur-sm">
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed whitespace-pre-wrap">
                  {isConnecting ? '接続中...' : isStreaming ? analysis + '▊' : analysis}
                </p>
              </div>

              <button
                onClick={onLineConversion}
                disabled={isConnecting || isStreaming}
                className="w-full bg-gradient-to-r from-[#06C755] to-[#05b04b] text-white font-bold py-3 sm:py-4 px-4 sm:px-6 rounded-lg hover:from-[#05b04b] hover:to-[#049c42] transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 sm:gap-3 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed mt-4"
              >
                <ExternalLink className="w-4 h-4 sm:w-5 sm:h-5" />
                LINEで詳細な診断レポートを受け取る
              </button>

              <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-gradient-to-r from-green-900/30 to-emerald-900/30 rounded-lg border border-green-600/30">
                <p className="text-xs sm:text-sm text-green-300 leading-relaxed">
                  メッセージを送信した瞬間にAI診断が始まり、最新レポートが即座に届きます。
                </p>
              </div>
            </div>
          </div>
          
        <div className="relative sticky bottom-0 bg-gradient-to-t from-slate-900 via-slate-900/95 to-transparent px-3 py-3 sm:px-5 sm:py-4 border-t border-blue-800/30 backdrop-blur-sm">
          <p className="text-[10px] sm:text-xs text-blue-300/70 text-center">
            「AI 株式 アシスタント」を追加して、銘柄コード「{stockName}」または「{stockCode}」を送信
          </p>
        </div>
      </div>
    </div>
  );
}
