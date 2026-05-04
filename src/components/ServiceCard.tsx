import type { ServicePlan } from '../types';

type ServiceCardProps = {
  plan: ServicePlan;
  onSelect: () => void;
};

export function ServiceCard({ plan, onSelect }: ServiceCardProps) {
  return (
    <div className={`srv-card ${plan.featured ? 'pop' : ''}`}>
      {plan.badge && <div className="pop-badge">{plan.badge}</div>}
      <div className={`srv-ico ${plan.featured ? 'v' : 'g'}`}>{plan.icon}</div>
      <div className={`srv-price ${plan.featured ? '' : 'g'}`}>{plan.price}</div>
      <div className="srv-name">{plan.name}</div>
      <p className="srv-desc">{plan.description}</p>
      <ul className="srv-feats">
        {plan.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>
      <button className={`srv-btn ${plan.featured ? 'p' : 's'}`} onClick={onSelect} type="button">
        Get This Plan →
      </button>
    </div>
  );
}
