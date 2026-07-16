import { useEffect, useState } from 'react'
import { getFromApi } from './api.js'

export default function PeripheralsPage() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(6)
  const [peripherals, setPeripherals] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    async function loadPeripherals() {
      setLoading(true)
      setError('')

      try {
        const data = await getFromApi('/peripherals', { search, page, limit })
        if (active) setPeripherals(Array.isArray(data) ? data : [])
      } catch (requestError) {
        if (active) setError(requestError.message)
      } finally {
        if (active) setLoading(false)
      }
    }

    loadPeripherals()
    return () => {
      active = false
    }
  }, [search, page, limit])

  function changeLimit(event) {
    setLimit(Number(event.target.value))
    setPage(1)
  }

  return (
    <section>
      <h2 className="title">Peripherals</h2>
      <div className="content-layout">
        <aside className="filter-card">
          <div className="filter-group">
            <label htmlFor="peripheral-search">Search by name/category</label>
            <input id="peripheral-search"
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value)
                setPage(1)
              }}/>
          </div>
          <div className="filter-group">
            <label htmlFor="peripheral-limit">Per page</label>
            <select id="peripheral-limit" value={limit} onChange={changeLimit}>
              <option value="4">4</option>
              <option value="6">6</option>
              <option value="10">10</option>
            </select>
          </div>
        </aside>

        <div>
          {loading && <div className="message">Loading peripherals...</div>}
          {error && <div className="message">{error}</div>}
          {!loading && !error && peripherals.length === 0 && (
            <div className="message">No peripherals found on this page.</div>
          )}

          {!loading && !error && (
            <>
              <div className="card-grid">
                {peripherals.map((peripheral) => (
                  <article className="card" key={peripheral.id ?? peripheral.name}>
                    <h3>{peripheral.name}</h3>
                    <div className="detail-row"><span>Brand</span><span className="badge">{peripheral.brand}</span></div>
                    <div className="detail-row"><span>Category</span><span className="badge badge-gray">{peripheral.category}</span></div>
                    <div className="detail-row"><span>Price</span><span className="price">${peripheral.price}</span></div>
                  </article>
                ))}
              </div>

              <div className="pagination">
                <button type="button"
                  disabled={page === 1 || loading}
                  onClick={() => setPage((current) => current - 1)}>
                  Previous
                </button>
                <button type="button"
                  disabled={peripherals.length < limit || loading}
                  onClick={() => setPage((current) => current + 1)}>
                  Next
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}