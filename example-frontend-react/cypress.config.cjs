const {defineConfig} = require('cypress')

module.exports = defineConfig({
  defaultBrowser: 'chromium',
  chromeWebSecurity: false,
  allowCypressEnv: false,
  e2e: {},
})
