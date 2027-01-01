export async function submitForm(path, fields) {
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(fields),
  })
  // A static host may answer any path with the page itself, so check the body too.
  const result = response.ok ? await response.json() : null
  if (!result?.ok) throw new Error(`${path} answered ${response.status}`)
}
