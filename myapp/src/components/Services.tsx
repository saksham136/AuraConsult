import './Services.css';
import siteLayoutImg from '../assets/site-layout.jpeg';
import archDrawingImg from '../assets/arcthitectural drawing.png';
import advancedStructuralDesignImg from '../assets/advance structural design.png';
import retrofittingImg from '../assets/retrofitting.png.png';
import structuralAuditImg from '../assets/sutructural audit.png';
import mepProjectImg from '../assets/MEP PROJECT EXECUTION.png';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'Site Layout & Master Planning',
      description: 'Comprehensive design outlining spatial organization, infrastructure placement, and environmental considerations. We optimize land use while ensuring strict compliance with local zoning laws and building codes, setting the perfect foundation for your project.',
      image: siteLayoutImg
    },
    {
      id: 2,
      title: 'Architectural Drawing & 3D Modeling',
      description: 'Detailed visual representation of building design, layout, dimensions, materials, and aesthetic features. We tailor every floor plan and elevation to your specific project vision, balancing beautiful design with practical functionality.',
      image: archDrawingImg
    },
    {
      id: 3,
      title: 'Advanced Structural Design & Analysis',
      description: 'Technical illustrations detailing the framework, materials, dimensions, and load-bearing components essential for structural integrity. Utilizing industry-leading software, we provide rigorous seismic analysis and dynamic structural design to guarantee safety under all conditions.',
      image: advancedStructuralDesignImg
    },
    {
      id: 4,
      title: 'Retrofitting & Rehabilitation',
      description: 'Specialized engineering services dedicated to the maintenance and repair of concrete structures. We assess aging or damaged infrastructure and implement advanced retrofitting techniques to restore strength, upgrade load capacity, and extend the lifespan of the building.',
      image: retrofittingImg
    },
    {
      id: 5,
      title: 'Comprehensive Structural Audits',
      description: 'In-depth structural health monitoring and safety inspections. We evaluate existing buildings to identify vulnerabilities, ensure compliance with current safety standards, and provide actionable engineering reports for necessary interventions.',
      image: structuralAuditImg
    },
    {
      id: 6,
      title: 'MEP Design & Project Estimation',
      description: 'Complete Mechanical, Electrical, and Plumbing (MEP) integration combined with highly accurate project cost estimation. We provide detailed material takeoffs and budget planning to keep your construction project financially transparent and on track.',
      image: mepProjectImg
    }
  ];

  return (
    <section className="services" id="services">
      <div className="services-container">
        <div className="services-header">
          <h2>Service We Provide</h2>
          <p>Comprehensive Solutions: Precision in Civil Engineering, Structural Design, Architectural Drawings, MEP, Estimates, and Innovative Project Solutions.</p>
        </div>
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-image">
                <img src={service.image} alt={service.title} />
              </div>
              <div className="service-content">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button className="learn-more-btn">Learn More</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
