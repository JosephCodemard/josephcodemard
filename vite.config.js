import { defineConfig } from 'vite'

// Stamps the build date into index.html. The site is built on each deploy,
// so this is the date the live version was published.
function publishDate() {
  return {
    name: 'publish-date',
    transformIndexHtml(html) {
      const now = new Date()
      const zone = { timeZone: 'Europe/London' }
      const iso = now.toLocaleDateString('en-CA', zone)
      const text = now.toLocaleDateString('en-GB', { ...zone, dateStyle: 'long' })
      return html.replaceAll('%PUBLISH_ISO%', iso).replaceAll('%PUBLISH_DATE%', text)
    },
  }
}

export default defineConfig({
  // Relative asset paths work under /josephcodemard/ and on a custom domain.
  base: './',
  plugins: [publishDate()],
})
