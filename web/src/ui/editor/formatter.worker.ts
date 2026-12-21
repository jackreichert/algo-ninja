import type {Language} from '../../session'

// Parse and print locally. Never run the sheet or load a project configuration.
self.onmessage = async ({data}: MessageEvent<{lang: Language, text: string}>) => {
  try {
    if (data.lang === 'js') {
      const [{format}, babel, estree] = await Promise.all([
        import('prettier/standalone'), import('prettier/plugins/babel'), import('prettier/plugins/estree'),
      ])
      self.postMessage({text: await format(data.text, {parser: 'babel', plugins: [babel, estree], tabWidth: 2})})
    } else {
      const {default: init, Workspace, PositionEncoding} = await import('@astral-sh/ruff-wasm-web')
      await init()
      const workspace = new Workspace({}, PositionEncoding.Utf16)
      try {
        self.postMessage({text: workspace.format(data.text)})
      } finally {
        workspace.free()
      }
    }
  } catch {
    self.postMessage({error: 'Could not format. Check syntax or retry. Your code is unchanged.'})
  }
}
