import { useEffect, useState } from 'react'
import { getFromApi } from './api.js'

const brands = [
  'AMD',
  'Intel',
  'NVIDIA',
  'Corsair',
  'ASUS',
  'MSI',
  'EVGA',
  'G.Skill',
  'Kingston',
  'Samsung',
  'WD',
]

export default function CoreComponentsPage() {
  const [brand, setBrand] = useState('')
  const [sort, setSort] = useState('')
  const [components, setComponents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadComponents() {
      setLoading(true)
      setError('')

      try {
        const data = await getFromApi('/core-components', { brand, sort })
        if (active) setComponents(Array.isArray(data) ? data : [])
      } catch (requestError) {
        if (active) setError(requestError.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadComponents()
    return () => {
      active = false
    }
  }, [brand, sort])

  return (
    <section>
      <h2 className="title">Core Components</h2>
      <div className="content-layout">
        <aside className="filter-card">
          <div className="filter-group">
            <label htmlFor="component-brand">Filter by brand</label>
            <select id="component-brand"
              value={brand}
              onChange={(event) => setBrand(event.target.value)}>
              <option value="">All</option>
              {brands.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="component-sort">Sort by</label>
            <select id="component-sort"
              value={sort}
              onChange={(event) => setSort(event.target.value)}>
              <option value="">None</option>
              <option value="name">Name</option>
              <option value="price">Price</option>
            </select>
          </div>
        </aside>

        <div>
          {loading && <div className="message">Loading core components...</div>}
          {error && <div className="message">{error}</div>}
          {!loading && !error && components.length === 0 && (
            <div className="message">No core components found.</div>
          )}

          {!loading && !error && components.length > 0 && (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Brand</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Wattage</th>
                  </tr>
                </thead>
                <tbody>
                  {components.map((component) => (
                    <tr key={component.id ?? component.name}>
                      <td>{component.name}</td>
                      <td><span className="badge">{component.brand}</span></td>
                      <td><span className="badge badge-gray">{component.category}</span></td>
                      <td className="price">${component.price}</td>
                      <td>{component.wattage}W</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}