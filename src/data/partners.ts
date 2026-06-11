export interface Partner {
  name: string;
  logo: string;
  description: string;
}

// Logo→company mappings are best-guess inferences from source order.
// Each is marked for visual verification against the live site.
// <!-- verify against live site --> before finalizing.
export const partners: Partner[] = [
  {
    name: 'Allseas',
    logo: '/images/partner-allseas.png', // <!-- verify against live site -->
    description:
      'Specializes in offshore pipeline installation, heavy lifting, deep-sea mining, and river waste collection. Operates a versatile fleet of advanced vessels designed and optimized in-house. Delivers large and complex offshore energy projects globally. Pioneers technological innovations to push industry boundaries.',
  },
  {
    name: 'Boskalis',
    logo: '/images/partner-boskalis.png', // <!-- verify against live site -->
    description:
      'Global leader in maritime services, specializing in dredging, offshore energy, and salvage operations. Offers innovative solutions for sustainable infrastructure development and coastal protection. Operates a modern fleet and advanced equipment worldwide. Focuses on environmental and economic sustainability.',
  },
  {
    name: 'DAMEN',
    logo: '/images/partner-damen.jpg', // <!-- verify against live site -->
    description:
      'Designs, builds, and services vessels for offshore, defense, and dredging industries. Provides tailor-made maritime solutions to meet diverse client needs. Innovates with sustainable and efficient shipbuilding technologies. Delivers high-performance vessels for global markets.',
  },
  {
    name: 'Calypso',
    logo: '/images/partner-calypso.jpg', // <!-- verify against live site -->
    description:
      'Calypso supports jack-up operations. They are an independent engineering and consultancy firm, specialized in jack-up technology. Their clients operate jack-ups worldwide, in civil construction, offshore wind and oil & gas projects. Their clients are supported throughout their projects from winning tenders through to hands-on execution support.',
  },
  {
    name: 'Deep C',
    logo: '/images/partner-deepc.jpeg', // <!-- verify against live site -->
    description:
      'Develops and manages industrial zones and port infrastructure in North Vietnam. Focuses on providing sustainable investment locations for global industries. Aims to establish Vietnam\'s first eco-industrial park. Supports regional economic growth and modern infrastructure development',
  },
  {
    name: 'DEME',
    logo: '/images/partner-deme.jpg', // <!-- verify against live site -->
    description:
      'Operates in offshore energy, dredging, and marine infrastructure, offering environmental solutions. Specializes in complex offshore wind farm installations and innovative dredging projects. Focuses on sustainability and cutting-edge technology. Contributes to global energy transition and coastal protection.',
  },
  {
    name: 'ExxonMobil',
    logo: '', // No distinct logo asset isolated in source — verify on live site
    description:
      'Multinational energy company engaged in oil and gas exploration, production, and refining. Develops advanced technologies to enhance energy efficiency and sustainability. Plays a major role in global energy supply chains. Aims for long-term growth and lower-carbon energy solutions',
  },
  {
    name: 'GustoMSC',
    logo: '/images/partner-gustomsc.png', // <!-- verify against live site -->
    description:
      'With more than 150 years of experience and a history of innovation in the maritime industry, their team of designers and engineers turn technical knowledge into practical, creative solutions for the Offshore Wind and Oil & Gas sectors. They provide engineering consultancy and operational support to improve the performance of new and existing jack-ups, vessels, and semi-submersibles, ensuring safe and efficient operations at sea.',
  },
  {
    name: 'IQIP',
    logo: '/images/partner-iqip.png', // <!-- verify against live site -->
    description:
      'Supplies foundation and installation equipment for offshore energy projects, including wind farms. Designs innovative piling and lifting tools for efficient operations. Focuses on sustainability and reducing environmental impact. Supports infrastructure development with high-quality engineering solutions.',
  },
  {
    name: 'IV-Group',
    logo: '/images/partner-ivgroup.png', // <!-- verify against live site -->
    description:
      'Provides engineering consultancy across energy, climate, and infrastructure sectors. Designs offshore platforms, submarines, and large-scale infrastructure like sluices. Focuses on complex, multidisciplinary challenges with innovative solutions. Combines technical expertise with a sustainable approach.',
  },
  {
    name: 'Jan De Nul',
    logo: '/images/partner-jandenul.png', // <!-- verify against live site -->
    description:
      'Specializes in maritime, civil, and environmental engineering projects worldwide. Builds and maintains offshore wind farms, ports, and coastal defenses. Innovates with environmentally friendly dredging and construction techniques. Improves global infrastructure and fosters sustainable development.',
  },
  {
    name: 'Jumbo',
    logo: '', // verify on live site
    description:
      'Offers heavy lift shipping and offshore transportation services. Focuses on transporting and installing large offshore structures safely and efficiently. Combines engineering expertise with a modern fleet of vessels. Supports oil, gas, and renewable energy projects worldwide.',
  },
  {
    name: 'Mocean',
    logo: '/images/partner-mocean.png', // <!-- verify against live site -->
    description:
      'Delivers hydrodynamic and offshore engineering solutions, specializing in offshore wind projects. Provides feasibility studies, cable installation support, and mooring analyses. Optimizes marine operations with cutting-edge engineering tools. Focuses on improving project efficiency and sustainability.',
  },
  {
    name: 'Eni',
    logo: '/images/partner-eni.png', // <!-- verify against live site -->
    description:
      'Integrated energy company advancing the energy transition with sustainable solutions. Operates in oil, gas, and renewable energy sectors globally. Aims for carbon neutrality by 2050 with innovative technologies. Committed to sustainable energy production and environmental stewardship.',
  },
  {
    name: 'NKT',
    logo: '/images/partner-nkt.png', // <!-- verify against live site -->
    description:
      'Designs and manufactures high-performance power cables for energy transmission. Supports renewable energy projects, including offshore wind farms. Ensures efficient and reliable power supply through advanced cable technologies. Focuses on meeting growing global energy demands sustainably.',
  },
  {
    name: 'Offshore Independents Rotterdam',
    logo: '/images/partner-offshoreindependents.png', // <!-- verify against live site -->
    description:
      'Provides independent technical advice and project management for offshore industries. Specializes in engineering analyses, procurement, and tendering support. Ensures neutrality by avoiding asset ownership or industry ties. Serves clients in oil, gas, and renewable energy sectors.',
  },
  {
    name: 'Seaway 7',
    logo: '/images/partner-seaway7.png', // <!-- verify against live site -->
    description:
      'Specializes in the installation of offshore wind farms, including foundations and turbines. Offers EPCI, Transportation & Installation, and Balance of Plant services. Operates a fleet of advanced vessels for efficient project delivery. Focuses on renewable energy development and innovation.',
  },
  {
    name: 'Subsea 7',
    logo: '/images/partner-subsea7.png', // <!-- verify against live site -->
    description:
      'Delivers subsea engineering, construction, and services for offshore oil, gas, and renewables. Provides integrated solutions for subsea infrastructure design, installation, and maintenance. Focuses on safe, sustainable, and cost-effective project execution. Enhances energy production efficiency worldwide.',
  },
  {
    name: 'Smulders',
    logo: '/images/partner-smulders.svg', // <!-- verify against live site -->
    description:
      'Manufactures steel foundations and substations for offshore wind farms. Offers turnkey solutions from design to installation. Focuses on quality, safety, and sustainability in production processes. Supports the global transition to renewable energy.',
  },
  {
    name: 'TenneT',
    logo: '/images/partner-tennet.jpg', // <!-- verify against live site -->
    description:
      'Manages electricity transmission networks in the Netherlands and Germany. Develops and maintains critical high-voltage grid infrastructure. Supports the integration of renewable energy into the power grid. Ensures reliable and secure electricity supply across regions.',
  },
];
