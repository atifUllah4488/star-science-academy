import './loader.css'

const Loader = () => {
  return (
    <div className="loader-overlay" role="status" aria-live="polite" aria-label="Loading page">
      <div className="loader-content">
        <div className="loader-spinner" />
        <p>Loading...</p>
      </div>
    </div>
  )
}

export default Loader
