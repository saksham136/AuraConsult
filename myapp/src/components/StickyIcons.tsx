import './StickyIcons.css';

export default function StickyIcons() {
  return (
    <div className="sticky-icons">
      <a href="#phone" className="sticky-icon phone-icon" title="Call us">
        <span>📞</span>
      </a>
      <a href="#whatsapp" className="sticky-icon whatsapp-icon" title="WhatsApp us">
        <span>💬</span>
      </a>
    </div>
  );
}
