import type { Office, Review, ServicePlan } from '../types';

export const stats = [
  { icon: '👥', value: '50,000+', label: 'Active Customers' },
  { icon: '📶', value: '99.9%', label: 'Network Uptime' },
  { icon: '🗺️', value: '450+', label: 'Delhi Localities' },
  { icon: '🏆', value: '12', label: 'Industry Awards' },
];

export const features = [
  { icon: '⚡', title: 'Blazing Fast', text: 'Fiber-optic up to 1 Gbps symmetrical with under 5ms latency.' },
  { icon: '🛡️', title: 'Always Secure', text: 'Enterprise-grade DDoS protection on every plan, no extra cost.' },
  { icon: '🎧', title: '24/7 Support', text: 'Real humans in Hindi & English. No bots, no hold music.' },
  { icon: '📡', title: 'Wide Coverage', text: '450+ localities across all 11 Delhi districts, growing monthly.' },
];

export const plans: ServicePlan[] = [
  {
    icon: '📡',
    price: '₹499/month',
    name: 'Home Broadband',
    description: 'High-speed fiber for homes across Delhi. 99.9% uptime guarantee.',
    features: ['Up to 100 Mbps', 'Unlimited data', 'Free router included', '24/7 support'],
    featured: true,
    badge: 'POPULAR',
  },
  {
    icon: '🖥️',
    price: '₹5,999/month',
    name: 'Leased Line',
    description: "Dedicated enterprise-grade connection for businesses requiring uncompromised reliability.",
    features: ['1 Gbps symmetric', '99.99% SLA', 'Static IP included', 'Priority 24/7 support'],
    featured: true,
    badge: 'BUSINESS',
  },
  {
    icon: '💼',
    price: '₹1,499/month',
    name: 'Business Broadband',
    description: 'Optimized broadband for SMEs and startups with priority routing.',
    features: ['Up to 500 Mbps', '5 static IPs', 'Business SLA', 'Dedicated account manager'],
  },
  {
    icon: '⚡',
    price: '₹799/month',
    name: 'FTTH Fiber',
    description: 'Pure fiber directly to your home for the ultimate experience.',
    features: ['Up to 1 Gbps', 'Zero packet loss', '4K HD streaming', 'Low latency gaming'],
  },
];

export const reviews: Review[] = [
  { initials: 'RS', name: 'Rahul Sharma', date: 'Nov 2024', rating: 5, message: 'Excellent service! The fiber connection is incredibly fast. Never had a disconnection in 8 months. Highly recommend.' },
  { initials: 'PM', name: 'Priya Mehta', date: 'Oct 2024', rating: 5, message: 'Switched from another ISP - the difference is night and day. Support responds within minutes.' },
  { initials: 'AV', name: 'Amit Verma', date: 'Sep 2024', rating: 4, message: 'Good overall experience. Installation done professionally within 24 hours. Speed is exactly as promised.' },
  { initials: 'SK', name: 'Sunita Kapoor', date: 'Aug 2024', rating: 5, message: 'Best ISP in Delhi without a doubt. The leased line for my office has zero downtime. Worth every rupee.' },
  { initials: 'KS', name: 'Karan Singh', date: 'Jul 2024', rating: 5, message: 'Gaming latency dropped from 60ms to 3ms after switching to FTTH. This is exactly what Delhi needed.' },
  { initials: 'ND', name: 'Neha Dubey', date: 'Jun 2024', rating: 5, message: 'Our entire office building of 200 employees runs on NetVelocity. Zero complaints about internet ever.' },
];

export const offices: Office[] = [
  { name: 'Connaught Place', address: 'A-12, Connaught Place,\nNew Delhi - 110001', phone: '+91-11-4567-8900', isHq: true, pin: { left: '50%', top: '42%' }, coords: '28.6315, 77.2167' },
  { name: 'South Delhi', address: '45, Lajpat Nagar II,\nNew Delhi - 110024', phone: '+91-11-4567-8901', pin: { left: '58%', top: '62%' }, coords: '28.5672, 77.2430' },
  { name: 'West Delhi', address: 'Shop 7, Rajouri Garden,\nNew Delhi - 110027', phone: '+91-11-4567-8902', pin: { left: '22%', top: '44%' }, coords: '28.6500, 77.1200' },
  { name: 'North Delhi', address: '23, Rohini Sector 9,\nNew Delhi - 110085', phone: '+91-11-4567-8903', pin: { left: '38%', top: '18%' }, coords: '28.7041, 77.1025' },
];

export const timeline = [
  ['2015', 'Founded in South Delhi', 'Started with 50 customers and 3 employees in Lajpat Nagar.'],
  ['2017', 'Fiber Network Launch', "Expanded to 100+ localities, launched Delhi's first independent fiber network."],
  ['2019', '10,000 Customers', 'Crossed major milestone and opened West Delhi branch office.'],
  ['2021', 'Enterprise Division', 'Launched dedicated leased line services for enterprises and data centers.'],
  ['2023', '50,000+ Customers', 'Serving 450+ localities across all 11 Delhi districts.'],
  ['2024', '10 Gbps Coming Soon', 'Launching 10 Gbps FTTH tier - fastest residential internet in Delhi.'],
];
