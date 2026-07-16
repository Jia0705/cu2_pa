const API_BASE_URL = 'https://jpk-202607-pa-b.onrender.com'

export async function getFromApi(endpoint, parameters = {}) {
  const query = new URLSearchParams()

  Object.entries(parameters).forEach(([key, value]) => {
    if (value !== '' && value !== null && value !== undefined) {
      query.set(key, value)
    }
  })

  const queryString = query.toString()
  const url = `${API_BASE_URL}${endpoint}${queryString ? `?${queryString}` : ''}`
  let response

  try {
    response = await fetch(url)
  } catch {
    throw new Error('Server Error')
  }

  if (!response.ok) {
    throw new Error(`Failed to load ${response.status})`)
  }
  return response.json()
}