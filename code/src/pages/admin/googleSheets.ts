export type SheetRow = { __row: number; [key: string]: string | number }
export type TrackerData = Record<string, SheetRow[]>
type OAuthReply = { access_token?: string; error?: string; error_description?: string }
type TokenClient = { requestAccessToken: (options?: { prompt?: string }) => void }
type GoogleIdentity = { accounts: { oauth2: { initTokenClient: (options: { client_id: string; scope: string; callback: (reply: OAuthReply) => void; error_callback?: (error: { type?: string }) => void }) => TokenClient } } }

declare global {
  interface Window { google?: GoogleIdentity }
}

export const careersSpreadsheetId = '1SqNeojYY-66LJqVkG6x77rHsv-ewzh38jpOwYYvJGbo'
export const trackerTabs = [
  { name: 'Job Tracker', end: 'AG' },
  { name: 'Networking', end: 'K' },
  { name: 'CV Versions', end: 'G' },
  { name: 'Interviews', end: 'J' },
  { name: 'Skill Gaps', end: 'I' },
  { name: 'Daily Log', end: 'M' },
  { name: 'Histórico', end: 'F' },
] as const

export function parseSheetRows(values: string[][]): SheetRow[] {
  if (!values.length) return []
  const headers = values[0].map((value) => value.trim())
  return values.slice(1).flatMap((cells, index) => {
    if (!cells.some((value) => String(value ?? '').trim())) return []
    const row: SheetRow = { __row: index + 2 }
    headers.forEach((header, cellIndex) => {
      if (header) row[header] = cells[cellIndex] ?? ''
    })
    return [row]
  })
}

export async function loadCareersData(accessToken: string): Promise<TrackerData> {
  const entries = await Promise.all(trackerTabs.map(async ({ name, end }) => {
    const range = encodeURIComponent(`'${name}'!A1:${end}1000`)
    const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${careersSpreadsheetId}/values/${range}?valueRenderOption=FORMATTED_VALUE`, {
      headers: { Authorization: `Bearer ${accessToken}` },
    })
    if (!response.ok) {
      const payload = await response.json().catch(() => ({}))
      throw new Error(payload.error?.message || `Google Sheets returned ${response.status}`)
    }
    const payload = await response.json()
    return [name, parseSheetRows(payload.values ?? [])] as const
  }))
  return Object.fromEntries(entries)
}

export async function updateTrackerRow(accessToken: string, rowNumber: number, updates: { status: string; stage: string; followUp: string; nextAction: string; notes: string }): Promise<void> {
  const values = [
    { range: `'Job Tracker'!F${rowNumber}`, values: [[updates.status]] },
    { range: `'Job Tracker'!L${rowNumber}`, values: [[updates.stage]] },
    { range: `'Job Tracker'!M${rowNumber}`, values: [[updates.followUp]] },
    { range: `'Job Tracker'!AC${rowNumber}`, values: [[updates.notes]] },
    { range: `'Job Tracker'!AD${rowNumber}`, values: [[updates.nextAction]] },
  ]
  const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${careersSpreadsheetId}/values:batchUpdate`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ valueInputOption: 'USER_ENTERED', data: values }),
  })
  if (!response.ok) {
    const payload = await response.json().catch(() => ({}))
    throw new Error(payload.error?.message || `Google Sheets returned ${response.status}`)
  }
}

export function isActiveApplication(row: SheetRow): boolean {
  const status = String(row['Status'] ?? '').trim().toLowerCase()
  return ['triagem', 'aplicada', 'em andamento', 'em processo', 'entrevista', 'teste', 'oferta'].some((value) => status.includes(value))
}

export function asText(row: SheetRow | undefined, key: string): string {
  return String(row?.[key] ?? '').trim()
}

export function requestSheetsAccessToken(clientId: string): Promise<string> {
  if (!window.google?.accounts?.oauth2) return Promise.reject(new Error('Google authorization is still loading. Try again shortly.'))
  return new Promise((resolve, reject) => {
    const client = window.google!.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: 'https://www.googleapis.com/auth/spreadsheets',
      callback: (reply) => reply.access_token ? resolve(reply.access_token) : reject(new Error(reply.error_description || reply.error || 'Google authorization was not granted.')),
      error_callback: (error) => reject(new Error(error.type || 'Google authorization could not be opened.')),
    })
    client.requestAccessToken({ prompt: 'select_account' })
  })
}
