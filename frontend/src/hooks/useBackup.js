import { useCallback, useState } from 'react'
import { downloadBackupApi, fetchBackupLogsApi, requestBackupApi } from '../api/backupApi'
import { extractApiError } from '../api/client'
import { sortByCloudTimestamp } from '../utils/cloudTime'

export function useBackup() {
  const [logs, setLogs] = useState([])
  const [isLoadingLogs, setIsLoadingLogs] = useState(false)
  const [isTriggering, setIsTriggering] = useState(false)
  const [downloadingFileName, setDownloadingFileName] = useState('')
  const [feedback, setFeedback] = useState(null)

  const loadLogs = useCallback(async () => {
    setIsLoadingLogs(true)
    try {
      const list = await fetchBackupLogsApi()
      const sorted = sortByCloudTimestamp(list, 'backed_up_at').reverse()
      setLogs(sorted)
    } catch (err) {
      setFeedback({
        type: 'error',
        text: extractApiError(err, 'Gagal memuat riwayat backup.'),
      })
    } finally {
      setIsLoadingLogs(false)
    }
  }, [])

  const triggerBackup = useCallback(async () => {
    setIsTriggering(true)
    setFeedback(null)
    try {
      const result = await requestBackupApi()
      const fileName =
        result?.file_name ?? result?.backup_log?.file_name ?? result?.log?.file_name
      setFeedback({
        type: 'success',
        text: fileName
          ? `Backup berhasil disimpan ke PC Backup Storage (${fileName}).`
          : 'Backup berhasil disimpan ke PC Backup Storage.',
      })
      await loadLogs()
    } catch (err) {
      setFeedback({
        type: 'error',
        text: extractApiError(
          err,
          'Backup gagal. Pastikan service PC Backup Storage sedang aktif.',
        ),
      })
      await loadLogs()
    } finally {
      setIsTriggering(false)
    }
  }, [loadLogs])

  const downloadBackup = useCallback(async (fileName) => {
    setDownloadingFileName(fileName)
    setFeedback(null)
    try {
      await downloadBackupApi(fileName)
      setFeedback({
        type: 'success',
        text: 'File Excel berisi data akun Anda berhasil diunduh.',
      })
    } catch (err) {
      setFeedback({
        type: 'error',
        text: extractApiError(err, 'Gagal mengunduh file backup.'),
      })
    } finally {
      setDownloadingFileName('')
    }
  }, [])

  const clearFeedback = useCallback(() => setFeedback(null), [])

  return {
    logs,
    isLoadingLogs,
    isTriggering,
    downloadingFileName,
    feedback,
    loadLogs,
    triggerBackup,
    downloadBackup,
    clearFeedback,
  }
}
