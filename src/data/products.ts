// Central product database. Add or edit products here only; every page reads from this file.
export const CATEGORIES = [
  'Foaming Agents', 'Polymer Modifiers', 'Functional Powders', 'Processing Aids', 'Pigments & Fillers',
  'Plasticisers', 'Stabilizers & Lubricants', 'Binders & Emulsions', 'Speciality Additives',
] as const
export type Category = (typeof CATEGORIES)[number]
export type ProductType = 'Blowing agent' | 'Additive' | 'Polymer' | 'Mineral / filler' | 'Pigment' | 'Plasticiser' | 'Binder' | 'Branded speciality'

export interface Product {
  slug: string; name: string; category: Category; type: ProductType; description: string
  industries: string[]; applications: string[]; featured?: boolean; note?: string
}

const plasticiserNote = 'Phthalate plasticisers including DOP (DEHP) and DBP are restricted for many uses, for example under EU REACH and RoHS. Confirm the legal requirements for your end use and destination market before use.'

const p = (slug: string, name: string, category: Category, type: ProductType, industries: string, applications: string[], description: string, extra: Partial<Product> = {}): Product =>
  ({ slug, name, category, type, industries: industries.split(' '), applications, description, ...extra })

export const PRODUCTS: Product[] = [
  p('expandable-microspheres', 'Expandable Microspheres', 'Foaming Agents', 'Blowing agent', 'footwear textiles-artificial-leather', ['Lightweight footwear', 'Foam structure development', 'Synthetic leather'], 'Thermally expandable polymer microspheres used to support lightweight structures, density reduction and controlled expansion.', { featured: true }),
  p('azodicarbonamide', 'Azodicarbonamide (ADC)', 'Foaming Agents', 'Blowing agent', 'footwear textiles-artificial-leather', ['PVC shoe soles', 'EVA footwear', 'Foam structure development'], 'A chemical blowing agent used for cellular structure development in selected polymer and rubber formulations.', { featured: true }),
  p('obsh-foaming-agent', 'OBSH Foaming Agent', 'Foaming Agents', 'Blowing agent', 'footwear textiles-artificial-leather', ['Rubber soles', 'Foam structure development'], 'An organic blowing agent used for controlled foam generation in selected rubber and polymer applications.'),
  p('zinc-oxide', 'Zinc Oxide', 'Functional Powders', 'Additive', 'footwear', ['Rubber soles', 'Polymer compounding'], 'A functional additive used in rubber compounding and vulcanisation systems.'),
  p('zinc-stearate', 'Zinc Stearate', 'Stabilizers & Lubricants', 'Additive', 'footwear', ['Polymer compounding', 'PVC shoe soles'], 'A metal stearate used as a lubricant, release agent and processing aid.'),
  p('calcium-stearate', 'Calcium Stearate', 'Stabilizers & Lubricants', 'Additive', 'footwear', ['Polymer compounding', 'PVC shoe soles'], 'A metal stearate used as a lubricant, release agent and processing aid.'),
  p('chlorinated-polyethylene', 'Chlorinated Polyethylene (CPE)', 'Polymer Modifiers', 'Polymer', 'footwear pvc wires-cables', ['Polymer compounding', 'Rigid PVC profiles', 'Cable sheathing'], 'A polymer modifier used to improve selected impact, flexibility and toughness characteristics.', { featured: true }),
  p('fumed-silica', 'Fumed Silica', 'Functional Powders', 'Additive', 'footwear pvc textiles-artificial-leather', ['Rheology control', 'Surface texture modification', 'PVC compounding'], 'A functional silica additive used for rheology modification, anti-settling and formulation stability.', { featured: true }),
  p('polyvinyl-butyral', 'Polyvinyl Butyral (PVB)', 'Binders & Emulsions', 'Polymer', 'footwear', ['Polymer compounding', 'Adhesion'], 'A functional polymer used in selected adhesion and speciality formulation applications.'),
  p('pvc-processing-aids', 'PVC Processing Aids', 'Processing Aids', 'Additive', 'footwear wires-cables', ['PVC shoe soles', 'Flexible PVC compounds'], 'Additives used to support PVC fusion, flow and processing behaviour.', { featured: true }),
  p('titanium-dioxide', 'Titanium Dioxide', 'Pigments & Fillers', 'Pigment', 'paints-inks-coatings wires-cables textiles-artificial-leather', ['Decorative paints', 'Industrial coatings', 'Polymer coloration'], 'A white pigment used to provide opacity, whiteness and brightness.', { featured: true }),
  p('emulsions', 'Emulsions', 'Binders & Emulsions', 'Binder', 'paints-inks-coatings', ['Water-based coatings', 'Decorative paints'], 'Polymer-based materials used for film formation, adhesion and coating performance.'),
  p('acrylic-binders', 'Acrylic Binders', 'Binders & Emulsions', 'Binder', 'paints-inks-coatings', ['Water-based coatings', 'Printing inks', 'Industrial coatings'], 'Polymer-based materials used for film formation, adhesion and coating performance.'),
  p('speciality-silica', 'Speciality Silica', 'Functional Powders', 'Additive', 'paints-inks-coatings', ['Rheology control', 'Surface modification'], 'Functional silica for rheology control and surface modification.'),
  p('silicone-microspheres', 'Silicone Microspheres', 'Speciality Additives', 'Additive', 'paints-inks-coatings textiles-artificial-leather led-lighting', ['Surface modification', 'Optical polymer applications', 'Surface texture modification'], 'Fine spherical particles used for functional surface modification and selected optical applications.'),
  p('acrylic-processing-aids', 'Acrylic Processing Aids', 'Processing Aids', 'Additive', 'pvc cpvc', ['PVC foam boards', 'PVC pipes', 'CPVC compounding'], 'Additives used to support PVC fusion, melt strength and processing behaviour.'),
  p('calcium-carbonate', 'Calcium Carbonate', 'Pigments & Fillers', 'Mineral / filler', 'pvc cpvc', ['PVC pipes', 'PVC compounding', 'CPVC compounding'], 'A mineral filler used for formulation optimisation and physical property adjustment.'),
  p('pvc-stabilizers', 'PVC Stabilizers', 'Stabilizers & Lubricants', 'Additive', 'pvc wires-cables', ['PVC pipes', 'Extruded PVC products', 'Cable insulation'], 'Additives used to help protect polymers from thermal degradation during processing.', { featured: true }),
  p('industrial-lubricants', 'Industrial Lubricants', 'Stabilizers & Lubricants', 'Additive', 'pvc cpvc wires-cables', ['Polymer extrusion', 'Processing optimisation'], 'Materials used to support lubrication, release and processing control.', { featured: true }),
  p('industrial-waxes', 'Industrial Waxes', 'Processing Aids', 'Additive', 'pvc', ['Extruded PVC products', 'PVC compounding'], 'Materials used to support lubrication, release and processing control.'),
  p('cpvc-resin', 'CPVC Resin', 'Polymer Modifiers', 'Polymer', 'cpvc', ['CPVC compounding', 'Industrial piping systems'], 'A base polymer used in CPVC compounds and piping applications.'),
  p('stearic-acid', 'Stearic Acid', 'Stabilizers & Lubricants', 'Additive', 'cpvc', ['CPVC compounding', 'Processing optimisation'], 'A functional material used in selected lubrication and polymer processing applications.'),
  p('thermal-stabilizers', 'Thermal Stabilizers', 'Stabilizers & Lubricants', 'Additive', 'cpvc', ['Thermal stability', 'Polymer extrusion'], 'Additives used to help protect polymers from thermal degradation during processing.'),
  p('dop', 'DOP', 'Plasticisers', 'Plasticiser', 'wires-cables', ['Flexible PVC compounds', 'Plasticisation', 'Cable insulation'], 'A plasticiser used to impart flexibility to selected PVC formulations.', { featured: true, note: plasticiserNote }),
  p('dbp', 'DBP', 'Plasticisers', 'Plasticiser', 'wires-cables', ['Plasticisation'], 'A plasticiser used in selected industrial formulations, subject to applicable regulatory requirements.', { note: plasticiserNote }),
  p('colour-pigments', 'Colour Pigments', 'Pigments & Fillers', 'Pigment', 'wires-cables', ['Polymer coloration', 'Cable sheathing'], 'Materials used to provide colour in selected polymer and compound formulations.', { featured: true }),
  p('speciality-performance-additives', 'Speciality Performance Additives', 'Speciality Additives', 'Additive', 'paints-inks-coatings pvc textiles-artificial-leather led-lighting', ['Surface modification', 'Processing optimisation', 'Toy clay formulations'], 'Selected additives for application-specific performance requirements in polymer and coating formulations.', { featured: true }),
  p('crest-o-lite', 'CREST-O-LITE', 'Speciality Additives', 'Branded speciality', 'footwear', ['PVC shoe soles', 'Lightweight footwear', 'Foam structure development'], 'A speciality performance additive for PVC footwear applications, designed to support lightweight sole development, controlled cellular structure and improved processing characteristics.', { featured: true }),
  p('lumidisp-20', 'LUMIDISP 20', 'Speciality Additives', 'Branded speciality', 'led-lighting paints-inks-coatings', ['LED diffuser panels', 'Light-diffusing films', 'Surface modification'], 'A fine silicone microsphere powder with an average particle size of approximately 2 µm, suitable for evaluation in light diffusion, polymer modification, coatings and speciality functional applications.', { featured: true }),
]

export const byslug = (s?: string) => PRODUCTS.find((x) => x.slug === s)

export const SHOWCASE: [string, string][] = [
  ['Expandable Microspheres', 'expandable-microspheres'], ['Chemical Foaming Agents', 'azodicarbonamide'],
  ['Polymer Modifiers', 'chlorinated-polyethylene'], ['Functional Silica', 'fumed-silica'],
  ['Processing Aids', 'pvc-processing-aids'], ['Pigments', 'titanium-dioxide'], ['Plasticisers', 'dop'],
  ['Stabilizers', 'pvc-stabilizers'], ['Lubricants', 'industrial-lubricants'], ['Speciality Additives', 'speciality-performance-additives'],
]
