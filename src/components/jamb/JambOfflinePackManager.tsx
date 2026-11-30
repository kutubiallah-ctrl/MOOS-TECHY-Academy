import React, { useEffect, useState } from "react";
import {
  CheckCircle2,
  Download,
  HardDrive,
  RefreshCw,
  Trash2,
  WifiOff
} from "lucide-react";
import { JambOfflinePackMeta, JambSubjectId } from "../../types/jambCbt";
import { jambService } from "../../services/jambService";
import { useOnlineStatus } from "../../hooks/useOnlineStatus";
import { formatBytesCompact } from "../../data/jamb";

interface JambOfflinePackManagerProps {
  onPacksChanged?: () => void;
}

export const JambOfflinePackManager: React.FC<JambOfflinePackManagerProps> = ({
  onPacksChanged
}) => {
  const isOnline = useOnlineStatus();
  const [packs, setPacks] = useState<JambOfflinePackMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [busySubject, setBusySubject] = useState<JambSubjectId | null>(null);
  const [pendingCount, setPendingCount] = useState(0);
  const [syncing, setSyncing] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const loadStatus = async () => {
    setLoading(true);
    const [packList, pending] = await Promise.all([
      jambService.listOfflinePacksWithStatus(),
      jambService.getPendingSyncCount()
    ]);
    setPacks(packList);
    setPendingCount(pending);
    setLoading(false);
  };

  useEffect(() => {
    loadStatus();
  }, [isOnline]);

  const handleDownload = async (subject: JambSubjectId) => {
    setBusySubject(subject);
    setNotice(null);
    const res = await jambService.downloadOfflinePack(subject);
    setBusySubject(null);
    if (res.success) {
      setNotice(`Cached ${res.meta?.label || subject} (${res.meta?.sizeLabel || ""}) for offline study.`);
      await loadStatus();
      onPacksChanged?.();
    } else {
      setNotice(res.error || "Download failed.");
    }
  };

  const handleRemove = async (subject: JambSubjectId, label: string) => {
    setBusySubject(subject);
    await jambService.removeOfflinePack(subject);
    setBusySubject(null);
    setNotice(`Removed cached offline pack for ${label}.`);
    await loadStatus();
    onPacksChanged?.();
  };

  const handleSyncNow = async () => {
    setSyncing(true);
    setNotice(null);
    const res = await jambService.syncPendingOfflineBatches();
    setSyncing(false);
    await loadStatus();
    onPacksChanged?.();
    if (res.synced > 0 || res.skipped > 0) {
      setNotice(`Sync completed: ${res.synced} item(s) verified on server.`);
    } else {
      setNotice(isOnline ? "All local study records are already synced." : "Connect to the internet to sync pending items.");
    }
  };

  const downloadedCount = packs.filter((p) => p.isDownloaded).length;
  const totalCachedBytes = packs
    .filter((p) => p.isDownloaded)
    .reduce((acc, p) => acc + (p.sizeBytes || 0), 0);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <HardDrive className="h-5 w-5 text-sky-600" />
              <h2 className="text-lg font-semibold text-slate-900">
                Offline Subject Study Packs &amp; Sync Queue
              </h2>
            </div>
            <p className="text-xs text-slate-600">
              Cached locally: <strong className="font-mono">{downloadedCount}/{packs.length}</strong> subjects
              {" · "}Storage used: <strong className="font-mono">{formatBytesCompact(totalCachedBytes)}</strong>
              {" · "}Pending upload: <strong className="font-mono">{pendingCount}</strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            {!isOnline && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700">
                <WifiOff className="h-3.5 w-3.5" />
                Offline
              </span>
            )}
            <button
              type="button"
              onClick={handleSyncNow}
              disabled={syncing || !isOnline}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap shrink-0"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
              <span>{syncing ? "Syncing..." : pendingCount > 0 ? `Sync Now (${pendingCount})` : "Check Sync"}</span>
            </button>
          </div>
        </div>

        {notice && (
          <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 px-3.5 py-2.5 text-xs text-sky-900">
            {notice}
          </div>
        )}
      </div>

      {loading ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-36 rounded-2xl border border-slate-200 bg-white p-5 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {packs.map((pack) => {
            const isBusy = busySubject === pack.subject;
            return (
              <div
                key={pack.subject}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">{pack.label}</h3>
                    {pack.isDownloaded ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 shrink-0">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Cached
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-slate-500 shrink-0">Not cached</span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 font-mono tabular-nums">
                    {pack.questionCount} approved questions · {pack.sizeLabel} · v{pack.version}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    disabled={isBusy || !isOnline}
                    onClick={() => handleDownload(pack.subject)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-3 py-2 text-xs font-semibold text-white hover:bg-sky-700 disabled:opacity-50 whitespace-nowrap shrink-0"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>
                      {isBusy ? "Downloading..." : pack.isDownloaded ? "Update Pack" : `Download (${pack.sizeLabel})`}
                    </span>
                  </button>

                  {pack.isDownloaded && (
                    <button
                      type="button"
                      disabled={isBusy}
                      onClick={() => handleRemove(pack.subject, pack.label)}
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white p-2 text-slate-600 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      title={`Delete cached ${pack.label} pack`}
                      aria-label={`Delete cached ${pack.label} pack`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
