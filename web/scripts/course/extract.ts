import {readFileSync} from 'node:fs'
import {extractCourse} from '../../src/practice/lessons/sections.ts'

try {
  const result = extractCourse(JSON.parse(readFileSync(0, 'utf8')))
  process.stdout.write(JSON.stringify(result))
} catch (error) {
  const message = error instanceof Error ? error.message : 'course extract failed'
  process.stderr.write(`${message}\n`)
  process.exit(1)
}
