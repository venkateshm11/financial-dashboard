// src/utils/export.js

/**
 * Triggers a file download in the browser.
 */
function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement('a')
  a.href     = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

/**
 * Export transactions array as a CSV file.
 */
export function exportCSV(transactions) {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount (₹)']

  const rows = transactions.map(tx => [
    tx.date,
    `"${tx.description}"`,   // wrap in quotes to handle commas in names
    tx.category,
    tx.type,
    tx.amount,
  ])

  const csv = [headers, ...rows].map(r => r.join(',')).join('\n')
  downloadFile(csv, `finflow-transactions-${Date.now()}.csv`, 'text/csv')
}

/**
 * Export transactions array as a JSON file.
 */
export function exportJSON(transactions) {
  const json = JSON.stringify(transactions, null, 2)
  downloadFile(json, `finflow-transactions-${Date.now()}.json`, 'application/json')
}