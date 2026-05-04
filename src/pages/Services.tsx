import { Divider } from '../components/Divider';
import { SectionIntro } from '../components/SectionIntro';
import { ServiceCard } from '../components/ServiceCard';
import { plans } from '../data/siteData';
import type { PageId } from '../types';

type ServicesProps = {
  goPage: (page: PageId) => void;
};

export function Services({ goPage }: ServicesProps) {
  const popularPlans = plans.filter((plan) => plan.featured);
  const otherPlans = plans.filter((plan) => !plan.featured);

  return (
    <div className="page active">
      <div className="compact-hero">
        <SectionIntro tag="All Plans" title={<>Plans for Every <span className="grad">Need</span></>} text="Transparent pricing, no setup fees, no lock-in. Cancel anytime." />
      </div>
      <div className="container page-bottom">
        <Divider label="POPULAR_PLANS" />
        <div className="grid2 plan-grid">
          {popularPlans.map((plan) => <ServiceCard key={plan.name} plan={plan} onSelect={() => goPage('getconnection')} />)}
        </div>
        <Divider label="ALL_PLANS" />
        <div className="grid2 plan-grid">
          {otherPlans.map((plan) => <ServiceCard key={plan.name} plan={plan} onSelect={() => goPage('getconnection')} />)}
        </div>
        <div className="glass-v enterprise-box">
          <div>
            <SectionIntro tag="Enterprise" title="Need a Custom Solution?" text="Bespoke connectivity for large enterprises, data centers, and government organisations." />
            <button className="btn" type="button">📞 Call Enterprise Team</button>
          </div>
        </div>
      </div>
    </div>
  );
}
