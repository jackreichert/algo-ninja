import {defineConfig} from '@playwright/test'

export default defineConfig({
  testDir:'tests/e2e', timeout:60000, workers:2,
  expect:{timeout:12000},
  use:{baseURL:'http://127.0.0.1:4194/algo-dojo/', viewport:{width:1150,height:860}},
  projects:(['chromium','firefox','webkit'] as const).map(name=>({name,use:{browserName:name}})),
  webServer:{command:'npm run preview -- --port 4194 --strictPort',url:'http://127.0.0.1:4194/algo-dojo/'}
})
