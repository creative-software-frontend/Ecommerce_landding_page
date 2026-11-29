import { CheckCircle2, MapPin, PhoneCall, ShieldCheck } from 'lucide-react';

const INDICATORS = [
  { icon: ShieldCheck, label: 'SECURED' },
  { icon: CheckCircle2, label: 'ORIGINAL' },
  { icon: MapPin, label: 'CASH ON DELIVERY' },
  { icon: PhoneCall, label: '24/7 SUPPORT' },
];

/**
 * Section 8: Four trust indicators below the order confirmation button.
 */
function TrustIndicators() {
  return (
    <div className="trust-indicators-wrap">
      {INDICATORS.map(({ icon: IconComp, label }) => (
        <div key={label} className="trust-indicator-item">
          <IconComp size={15} strokeWidth={1.8} />
          <span className="trust-indicator-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

export default TrustIndicators;
