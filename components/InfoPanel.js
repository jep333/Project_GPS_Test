// components/InfoPanel.js
export default function InfoPanel({ analysis }) {
  if (!analysis || Object.keys(analysis).length === 0) return <div className="text-sm text-gray-400">No spatial insights yet</div>;
  return (
    <div className="bg-white p-3 rounded shadow mt-4">
      <h4 className="font-semibold">Insights</h4>
      {analysis.nearest && (
        <div className="mt-2">
          <div className="text-xs text-gray-500">Nearest</div>
          <div className="font-medium">{analysis.nearest.name}</div>
          <div className="text-sm text-gray-600">~{analysis.minDist?.toFixed(2)} km</div>
        </div>
      )}
      {analysis.counts && (
        <div className="mt-3">
          <div className="text-xs text-gray-500">Counts per category</div>
          <ul className="text-sm mt-1">
            {Object.entries(analysis.counts).map(([k, v]) => <li key={k}>{k}: {v}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}
