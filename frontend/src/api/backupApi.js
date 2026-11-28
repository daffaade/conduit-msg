import { apiClient } from './client'

export async function requestBackupApi() {
  const { data } = await apiClient.post('/backup/request')
  return data
}

export async function fetchBackupLogsApi() {
  const { data } = await apiClient.get('/backup/logs')
  return Array.isArray(data) ? data : (data?.logs ?? data?.data ?? [])
}

export async function downloadBackupApi(fileName) {
  try {
    const { data } = await apiClient.get('/backup/download', {
      params: { file_name: fileName },
      responseType: 'blob',
    })
    const url = window.URL.createObjectURL(data)
    const link = document.createElement('a')
    link.href = url
    link.download = `${fileName.replace(/\.json$/i, '')}_personal.xlsx`
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.setTimeout(() => window.URL.revokeObjectURL(url), 0)
  } catch (error) {
    if (error?.response?.data instanceof Blob) {
      const text = await error.response.data.text()
      try {
        error.response.data = JSON.parse(text)
      } catch {
        error.response.data = {}
      }
    }
    throw error
  }
}
