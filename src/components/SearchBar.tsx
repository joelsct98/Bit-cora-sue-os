interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <span className="search-icon">🔍</span>
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder="Buscar en tus sueños..."
      />
      {value && (
        <button className="clear-btn" onClick={() => onChange('')}>
          ✕
        </button>
      )}
    </div>
  )
}
