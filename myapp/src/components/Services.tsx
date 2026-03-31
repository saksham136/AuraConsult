import './Services.css';

export default function Services() {
  const services = [
    {
      id: 1,
      title: 'SITE LAYOUT PLAN',
      description: 'Site layout plan comprehensive design outlining spatial organization, infrastructure placement, and environmental considerations crucial for construction and development projects.',
      image: 'https://via.placeholder.com/400x300?text=Site+Layout+Plan'
    },
    {
      id: 2,
      title: 'STRUCTURAL DRAWING',
      description: 'Structural drawing technical illustration detailing framework, materials, dimensions, and load-bearing components essential for construction and engineering projects.',
      image: 'https://via.placeholder.com/400x300?text=Structural+Drawing'
    },
    {
      id: 3,
      title: 'ARCHITECTURAL DRAWING',
      description: 'Architectural drawing detailed visual representation of building design, layout, dimensions, materials, and aesthetic features for construction and planning purposes.',
      image: 'https://via.placeholder.com/400x300?text=Architectural+Drawing'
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
