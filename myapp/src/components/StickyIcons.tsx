import './StickyIcons.css';

const phoneNumber = '+917488089381';
const whatsappNumber = '917488089381';
const whatsappText = 'Hello Aura Design and Consulting, I would like to discuss a project.';

export default function StickyIcons() {
  return (
    <div className="sticky-icons">
      <a href={`tel:${phoneNumber}`} className="sticky-icon phone-icon" title="Call us">
        <span>📞</span>
      </a>
      <a
        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`}
        className="sticky-icon whatsapp-icon"
        title="WhatsApp us"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>💬</span>
      </a>
    </div>
  );
}
