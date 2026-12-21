import { useState } from 'react'
import './PortfolioBuddy.css'

function PortfolioBuddy() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="portfolio-buddy">

      {isOpen && (
        <div className="buddy-message">
          <button
            className="buddy-close"
            onClick={() => setIsOpen(false)}
            aria-label="Close message"
          >
            ×
          </button>

          <h4>Greetings, explorer! ✨</h4>
         
        </div>
      )}

      <button
        className="buddy-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Talk to Scholar"
        type="button"
      >
        <img
          src="/images/scholar.png"
          alt="Scholar robot companion"
        />
      </button>

    </div>
  )
}

export default PortfolioBuddy