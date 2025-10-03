import type { NextApiRequest, NextApiResponse } from 'next'

const API_BASE_URL = 'http://65.109.221.120:8001/api/v1'
const DEV_API_KEY = 'guTWglqTOUqrIEREdttI8B71Gwhb1o'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const pathArray: string[] = Array.isArray(req.query.path)
    ? req.query.path
    : req.query.path ? [req.query.path] : []

  const path = pathArray.join('/')
  const url = `${API_BASE_URL}/${path}`

  const method = req.method || 'GET'

  try {
    const headers: Record<string, string> = {
      'X-API-Key': DEV_API_KEY,
      ...(req.headers.authorization ? { Authorization: req.headers.authorization as string } : {}),
      ...(!['GET', 'HEAD'].includes(method) ? { 'Content-Type': 'application/json' } : {}),
    }

    const body = req.body && !['GET', 'HEAD'].includes(method) ? JSON.stringify(req.body) : undefined

    const response = await fetch(url, { method, headers, body })

    const text = await response.text()
    try {
      res.status(response.status).json(JSON.parse(text))
    } catch {
      res.status(response.status).send(text)
    }
  } catch (err: any) {
    res.status(500).json({ error: err.message })
  }
}