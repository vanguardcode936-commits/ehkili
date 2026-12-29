export async function GET() {
  const apiKey = process.env.FIREBASE_API_KEY?.trim() ?? ''
  const authDomain = process.env.FIREBASE_AUTH_DOMAIN?.trim() ?? ''
  const projectId = process.env.FIREBASE_PROJECT_ID?.trim() ?? ''
  const appId = process.env.FIREBASE_APP_ID?.trim() ?? ''
  if (!apiKey || !authDomain || !projectId || !appId) {
    return Response.json({ configured: false }, { headers: { 'cache-control': 'no-store' } })
  }
  return Response.json(
    { configured: true, apiKey, authDomain, projectId, appId },
    { headers: { 'cache-control': 'no-store' } },
  )
}
