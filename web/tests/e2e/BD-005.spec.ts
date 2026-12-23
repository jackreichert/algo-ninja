import {expect, test} from '@playwright/test'
import {readFileSync} from 'node:fs'
import {execFileSync} from 'node:child_process'

const native = JSON.parse(execFileSync(process.env.DOJO_PYTHON || '../.venv/bin/python',
  ['scripts/native_parity.py'],{encoding:'utf8'}))
for (const lang of ['js','py']) {
  const js=lang==='js'
  const pass=readFileSync('fixtures/pass.'+lang+'.txt','utf8')
  const fail=readFileSync('fixtures/fail.'+lang+'.txt','utf8')
  test(lang+' · parity, output, stop, timeout and clean retry',async({page,browserName,baseURL})=>{
    const requests:string[]=[]
    page.on('request', r=>requests.push(r.url()))
    await page.goto('./')
    const editor=page.getByLabel('Code editor')
    const run=page.locator('.run')
    const status=page.getByRole('status')
    await page.getByRole('button',{name:js?'JavaScript':'Python'}).click()
    await expect(status).toHaveText('Ready')
    expect(requests.some(r=>r.includes('/runtime/'))).toBe(false)
    for(const [name,code] of [['pass',pass],['fail',fail]]){
      await editor.fill(code)
      await run.click()
      const rows = native[lang][name]
      const passed = rows.filter((row: {passed:boolean}) => row.passed).length
      await expect(status).toHaveText(`${name === 'pass' ? 'Passed' : 'Failed'} · ${passed}/${rows.length}`)
      console.log(browserName,lang,name,await page.locator('.summary').innerText())
      const actual=await page.locator('.result').evaluateAll(rows=>rows.map(row=>({
        id:row.getAttribute('data-id'),passed:row.getAttribute('data-passed')==='true'
      })))
      expect(actual).toEqual(native[lang][name])
    }
    await page.getByRole('button',{name:/Console/}).click()
    const output=page.locator('.content')
    const loop=js?'console.log("marker"); while(true){}':'print("marker",flush=True)\nwhile True: pass'
    await editor.fill(loop)
    await run.click()
    await expect(output).toContainText('marker')
    await run.click()
    await expect(status).toHaveText('Stopped')
    await expect(output).toContainText('marker')
    await editor.fill(js?'export function phrasePalindrome(){console.warn("loop");while(true){}}':
      'def phrase_palindrome(text):\n    print("loop")\n    while True: pass')
    await run.click()
    await expect(status).toHaveText('Timed out')
    await expect(output).toContainText('loop')
    await editor.fill(js?'throw Error("bad sheet")':'raise ValueError("bad sheet")')
    await run.click()
    await expect(status).toHaveText('Run error')
    await expect(page.locator('.tray')).toContainText('bad sheet')
    const probe=js?'console.log(self.origin,typeof localStorage); for(let i=0;i<600;i++)console.log("line");':
      'import js\nprint(js.origin,hasattr(js,"localStorage"))\nfor i in range(600): print("line")\n'
    await editor.fill(probe+pass)
    await run.click()
    await expect(status).toHaveText('Passed · 10/10')
    await expect(output).toContainText('Output limit reached')
    await expect(output).toContainText('null')
    await expect(output).toContainText(js?'undefined':'False')
    await expect(page.locator('iframe')).toHaveCount(0)
    const previewOrigin = new URL(baseURL!).origin
    expect(requests.filter(r=>r.startsWith('http') && new URL(r).origin !== previewOrigin)).toEqual([])
  })
}
test('switching tabs cancels the old run and preserves separate drafts',async({page})=>{
  await page.goto('./')
  await page.getByLabel('Code editor').fill('while(true){}')
  await page.locator('.run').click()
  await expect(page.getByRole('status')).toHaveText('Running')
  await page.getByRole('button',{name:'Python'}).click()
  await expect(page.getByRole('status')).toHaveText('Ready')
  await expect(page.getByLabel('Code editor')).toHaveValue(/def phrase_palindrome/)
  await page.getByRole('button',{name:'JavaScript'}).click()
  await expect(page.getByLabel('Code editor')).toHaveValue('while(true){}')
})
test('corrupt Python asset prevents evaluation and retry works',async({page})=>{
  await page.goto('./')
  await page.getByRole('button',{name:'Python'}).click()
  await page.route('**/runtime/pyodide.mjs',r=>r.fulfill({body:'broken'}),{times:1})
  await page.locator('.run').click()
  await expect(page.getByRole('status')).toHaveText('Startup error')
  await expect(page.locator('.tray')).toContainText('integrity check failed')
  await page.locator('.run').click()
  await expect(page.getByRole('status')).toHaveText('Failed · 0/10')
})

test('load errors, blocked Python download and console diagnostics',async({page})=>{
  await page.goto('./')
  const status=page.getByRole('status')
  const run=page.locator('.run')
  for (const lang of ['JavaScript','Python']) {
    await page.getByRole('button',{name:lang}).click()
    const js=lang==='JavaScript'
    if(!js) {
      await page.route('**/runtime/python_stdlib.zip',r=>r.abort(),{times:1})
      await run.click()
      await expect(status).toHaveText('Startup error')
    }
    for (const text of ['!',js?'export const other=2':'other=2']) {
      await page.getByLabel('Code editor').fill(text)
      await run.click()
      await expect(status).toHaveText('Run error')
    }
    await page.getByLabel('Code editor').fill(js?'console.error("marker");throw Error("end")':
      'import sys\nprint("marker",file=sys.stderr)\nraise ValueError("end")')
    await page.getByRole('button',{name:/Console/}).click()
    await run.click()
    await expect(status).toHaveText('Run error')
    await expect(page.locator('.content')).toContainText('marker')
  }
})

test('blocked worker policy fails closed',async({page})=>{
  await page.route('**/js.html',async route=>{
    const response=await route.fetch()
    await route.fulfill({response,body:(await response.text()).replace('worker-src blob:',"worker-src 'none'")})
  })
  await page.goto('./')
  await page.locator('.run').click()
  await expect(page.getByRole('status')).toHaveText('Startup error')
})
