// All site imagery lives in src/assets/images. Replace a file (same name) to swap a picture.
const files = import.meta.glob('../assets/images/*.webp', { eager: true, import: 'default' }) as Record<string, string>
export const img = (name: string) => files[`../assets/images/${name}.webp`]

// Join names with "+" to show several pictures side by side.
export default function Art({ kind, className = '', label }: { kind: string; className?: string; label?: string }) {
  return (
    <div className={`flex h-full w-full bg-navy ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      {kind.split('+').map((k) => <img key={k} src={img(k)} alt="" loading="lazy" className="h-full w-0 min-w-0 flex-1 object-cover" />)}
    </div>
  )
}

const FILE: Record<string, string> = {
  'obsh-foaming-agent': 'obsh', 'chlorinated-polyethylene': 'cpe', 'polyvinyl-butyral': 'pvb', 'speciality-performance-additives': 'performance-additives',
}
export const Swatch = ({ seed }: { seed: string }) => <img src={img(`prod-${FILE[seed] ?? seed}`)} alt="" loading="lazy" className="h-full w-full object-cover" />
