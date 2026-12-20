// Emit only native test identities and verdicts, never failure details or source.
export default async function* results(events) {
  for await (const {type, data} of events) {
    if (type !== 'test:pass' && type !== 'test:fail') continue
    const {file, name, skip, todo} = data
    yield JSON.stringify({file, name, skipped: !!(skip || todo), passed: type === 'test:pass'}) + '\n'
  }
}
