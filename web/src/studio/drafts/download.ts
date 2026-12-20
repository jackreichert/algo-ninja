function saveBlob(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = name
  document.body.append(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 0)
}

export function downloadJson(name: string, text: string) {
  saveBlob(name, new Blob([text], {type: 'application/json'}))
}

export function downloadText(name: string, text: string) {
  saveBlob(name, new Blob([text], {type: 'text/plain;charset=utf-8'}))
}
