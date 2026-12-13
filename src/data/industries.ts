export interface Industry {
  slug: string; name: string; title: string; short: string; intro: string
  challenges: [string, string][]; applications: string[]; related: string[]; art: string; note?: string
}
const i = (slug: string, name: string, art: string, title: string, short: string, intro: string, challenges: [string, string][], applications: string, related: string, note?: string): Industry =>
  ({ slug, name, art, title, short, intro, challenges, applications: applications.split('|'), related: related.split(' '), note })

export const INDUSTRIES: Industry[] = [
  i('footwear', 'Footwear', 'ind-footwear', 'Speciality Chemicals for Footwear Manufacturing', 'Lightweight soles, controlled foaming and surface quality.',
    'We offer selected speciality chemicals for PVC, EVA, TPR and rubber footwear applications. Our portfolio supports lightweight sole development, controlled foaming, flexibility, surface quality and processing performance.',
    [['Weight reduction', 'Lowering sole density while keeping the flexibility and toughness the design needs.'], ['Uniform cell structure', 'Keeping expansion consistent from batch to batch and across the mould.'], ['Surface quality', 'Limiting surface defects while maintaining stable processing.']],
    'PVC shoe soles|EVA footwear|Rubber soles|Lightweight footwear|Foam structure development|Polymer compounding', 'textiles-artificial-leather pvc wires-cables'),
  i('paints-inks-coatings', 'Paints, Inks & Coatings', 'ind-paints-coatings', 'Functional Chemicals for Advanced Coating Applications', 'Opacity, film formation, rheology and surface effects.',
    'Selected pigments, binders, emulsions, silica and particle additives for formulators of paints, printing inks and industrial coatings.',
    [['Stability in storage', 'Controlling settling and viscosity drift over shelf life.'], ['Opacity and appearance', 'Balancing hiding power, brightness and finish against formulation cost.'], ['Film performance', 'Achieving reliable film formation and adhesion, including in water-based systems.']],
    'Decorative paints|Industrial coatings|Printing inks|Water-based coatings|Surface modification|Rheology control', 'textiles-artificial-leather led-lighting wires-cables'),
  i('pvc', 'PVC Foam Boards & Pipes', 'ind-pvc-foam-boards+ind-pvc-pipes', 'Performance Additives for PVC Processing', 'Fusion, impact strength, stability and extrusion control.',
    'Processing aids, modifiers, fillers, stabilizers and lubricants for extruded and compounded PVC products.',
    [['Consistent fusion', 'Reaching even gelation and melt strength at production line speeds.'], ['Heat history', 'Protecting the polymer from thermal degradation during extrusion.'], ['Property and cost balance', 'Optimising filler loading without losing impact or finish.']],
    'PVC foam boards|PVC pipes|Rigid PVC profiles|Extruded PVC products|PVC compounding', 'cpvc wires-cables footwear'),
  i('cpvc', 'CPVC', 'ind-cpvc', 'Raw Materials for CPVC Compound Manufacturing', 'Resin, stabilizers, lubricants and fillers for compounding.',
    'Core raw materials and additives for manufacturers producing CPVC compounds for piping and extrusion.',
    [['Narrow processing window', 'CPVC needs careful control of temperature and shear.'], ['Thermal stability', 'Preventing degradation and discolouration during compounding and extrusion.'], ['Melt flow', 'Managing fusion and lubrication for a consistent output.']],
    'CPVC compounding|Industrial piping systems|Polymer extrusion|Thermal stability|Processing optimisation', 'pvc wires-cables'),
  i('wires-cables', 'Wires & Cables', 'ind-wires-cables', 'Speciality Chemicals for Wire and Cable Manufacturing', 'Plasticisation, stabilization and colour for cable compounds.',
    'Plasticisers, modifiers, pigments, processing aids and stabilizers for flexible PVC insulation and sheathing compounds.',
    [['Flexibility and toughness', 'Meeting mechanical requirements across the service temperature range.'], ['Processing stability', 'Keeping extrusion smooth and surfaces clean.'], ['Compliance', 'Matching each formulation to the applicable cable standard and substance restrictions.']],
    'Flexible PVC compounds|Cable insulation|Cable sheathing|Polymer coloration|Plasticisation', 'pvc cpvc footwear',
    'Regulatory consideration: DOP (DEHP) and DBP are restricted for many applications, including under EU REACH and RoHS for electrical equipment. Confirm the applicable standards, customer specifications and destination-market rules before selecting a plasticiser.'),
  i('textiles-artificial-leather', 'Textiles, Artificial Leather & Toy Clay', 'ind-artificial-leather+ind-textiles+ind-toy-clay', 'Functional Additives for Flexible Materials', 'Expansion, texture and whiteness for flexible materials.',
    'Foaming agents, microspheres, silica and pigments for synthetic leather, textile coatings and other flexible materials.',
    [['Softness and hand-feel', 'Developing the intended touch without sacrificing durability.'], ['Controlled expansion', 'Obtaining an even foam layer across coated widths.'], ['Surface texture', 'Adjusting gloss and texture reproducibly.']],
    'Synthetic leather|Textile coatings|Flexible polymer materials|Surface texture modification|Toy clay formulations', 'footwear paints-inks-coatings',
    'Products are not represented as certified for children’s toys or consumer-contact use. Suitability must be established through your own testing and supporting documentation.'),
  i('led-lighting', 'LED Lighting & Light Diffusion', 'ind-led-lighting', 'Advanced Particle Technology for Light Diffusion', 'Fine particles for even, comfortable illumination.',
    'Particle additives for evaluation in diffuser sheets, films and optical polymer components.',
    [['Hiding LED hotspots', 'Spreading point sources into even illumination.'], ['Transmission balance', 'Increasing diffusion while retaining useful light output.'], ['Dispersion', 'Distributing fine particles uniformly in the host polymer.']],
    'LED diffuser panels|Polycarbonate sheets|PMMA sheets|Polystyrene components|Light-diffusing films|Optical polymer applications', 'paints-inks-coatings textiles-artificial-leather'),
]
