import './Gallery.css';

const galleryItems = [
  {
    id: 1,
    title: 'Project Site Survey',
    description: 'A detailed site assessment for planning and structural feasibility.',
    image: 'https://via.placeholder.com/400x300?text=Site+Survey'
  },
  {
    id: 2,
    title: 'Design Visualization',
    description: 'Architectural and structural visuals that bring your project concept to life.',
    image: 'https://via.placeholder.com/400x300?text=Design+Visualization'
  },
  {
    id: 3,
    title: 'Engineering Execution',
    description: 'Real-world execution support for construction, retrofitting, and auditing.',
    image: 'https://via.placeholder.com/400x300?text=Engineering+Execution'
  }
];

export default function Gallery() {
  return (
    <section className="gallery" id="gallery">
      <div className="gallery-container">
        <div className="gallery-header">
          <h2>Project Gallery</h2>
          <p>Explore a selection of our recent civil, structural, and architectural design work.</p>
        </div>

        <div className="gallery-grid">
          {galleryItems.map(item => (
            <div key={item.id} className="gallery-card">
              <img src={item.image} alt={item.title} />
              <div className="gallery-card-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
