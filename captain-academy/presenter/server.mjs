import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'

const host = '127.0.0.1'
const port = 4174
const files = {
  '/': [new URL('./index.html', import.meta.url), 'text/html; charset=utf-8'],
  '/presenter.css': [new URL('./presenter.css', import.meta.url), 'text/css; charset=utf-8'],
  '/presenter.js': [new URL('./presenter.js', import.meta.url), 'text/javascript; charset=utf-8'],
  '/notes.json': [
    new URL('../../.captain-private/captain-academy/week-01-machine-learning/presenter-notes.json', import.meta.url),
    'application/json; charset=utf-8',
  ],
}

createServer(async (request, response) => {
  response.setHeader('Cache-Control', 'no-store')
  response.setHeader('X-Content-Type-Options', 'nosniff')
  response.setHeader('Content-Security-Policy', "default-src 'self'; frame-src http://127.0.0.1:5173; frame-ancestors 'none'; base-uri 'none'")
  if (request.headers.host !== host + ':' + port || request.headers['sec-fetch-site'] === 'cross-site') {
    response.writeHead(403).end('Open the presenter from the captain laptop using the local address.')
    return
  }
  if (request.method !== 'GET' || !Object.hasOwn(files, request.url)) {
    response.writeHead(404).end('Page not found.')
    return
  }
  const [path, type] = files[request.url]
  try {
    const content = await readFile(path)
    response.writeHead(200, { 'Content-Type': type }).end(content)
  } catch (error) {
    if (error.code === 'ENOENT') response.writeHead(404).end('The local Week 01 captain notes are missing.')
    else response.writeHead(500).end('Could not read the presenter file.')
  }
}).listen(port, host, () => console.log('HawKins Lab local presenter: http://' + host + ':' + port))
