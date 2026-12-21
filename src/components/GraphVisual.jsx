import './GraphVisual.css'

function GraphVisual() {
  return (
    <div className="graph-visual">

      <div className="graph-heading">
        <span>NETWORK_01</span>
        <span className="live-status">● LIVE</span>
      </div>

      <div className="graph-animation">
        <svg viewBox="0 0 400 300" className="graph-svg">

          {/* Connections between nodes */}
          <line x1="70" y1="80" x2="190" y2="50" />
          <line x1="190" y1="50" x2="320" y2="100" />
          <line x1="70" y1="80" x2="130" y2="210" />
          <line x1="130" y1="210" x2="260" y2="240" />
          <line x1="260" y1="240" x2="320" y2="100" />
          <line x1="190" y1="50" x2="260" y2="240" />
          <line x1="70" y1="80" x2="320" y2="100" />

          {/* Network nodes */}
          <circle cx="70" cy="80" r="8" />
          <circle cx="190" cy="50" r="8" />
          <circle cx="320" cy="100" r="8" />
          <circle cx="130" cy="210" r="8" />
          <circle cx="260" cy="240" r="8" />

        </svg>
      </div>

      <div className="graph-footer">
        <span>GRAPH THEORY</span>
        <span>5 NODES / 7 EDGES</span>
      </div>

    </div>
  )
}

export default GraphVisual