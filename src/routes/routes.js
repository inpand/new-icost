import { lazy } from 'react'
const Home = lazy(() => import('../pages/Home'))
const About = lazy(() => import('../pages/About'))
const Success = lazy(() => import('../pages/Success'))
const Services = lazy(() => import('../pages/Services'))
const Programs = lazy(() => import('../pages/Programs'))
const Mechanical = lazy(() => import('../pages/Mechanical'))
const Electronics = lazy(() => import('../pages/Electronics'))
const Electromechanical = lazy(() => import('../pages/Electromechanical'))
const Beyond = lazy(() => import('../pages/Beyond'))
const AICE = lazy(() => import('../pages/AICE'))
const AiceExplore = lazy(() => import('../pages/AiceExplore'))
const Certifications = lazy(() => import('../pages/Certifications'))
const CEA = lazy(() => import('../pages/CEA'))
const CEP = lazy(() => import('../pages/CEP'))
const CEE = lazy(() => import('../pages/CEE'))
const Diploma = lazy(() => import('../pages/Diploma'))
const Corporate = lazy(() => import('../pages/Corporate'))
const CorporateTraining = lazy(() => import('../pages/CorporateTraining'))
const Capability = lazy(() => import('../pages/Capability'))
const Hiring = lazy(() => import('../pages/Hiring'))
const CostDEX = lazy(() => import('../pages/CostDEX'))
const Ecosystem = lazy(() => import('../pages/Ecosystem'))
const IcostGPT = lazy(() => import('../pages/IcostGPT'))
const KnowledgeHub = lazy(() => import('../pages/KnowledgeHub'))
const ArticleEstimator = lazy(() => import('../pages/ArticleEstimator'))
const ArticleNegotiation = lazy(() => import('../pages/ArticleNegotiation'))
const ArticleAi = lazy(() => import('../pages/ArticleAi'))
const Talent = lazy(() => import('../pages/Talent'))
const Contact = lazy(() => import('../pages/Contact'))
const FAQ = lazy(() => import('../pages/FAQ'))
const Policies = lazy(() => import('../pages/Policies'))
const Estimator = lazy(() => import('../pages/Estimator'))
const Support = lazy(() => import('../pages/Support'))
export const routes = [
  { path: '/', title: 'Home', parent: '/', Page: Home },
  { path: '/about', title: 'About', parent: '/about', Page: About },
  {
    path: '/success',
    title: 'Student Success Stories',
    parent: '/about',
    Page: Success,
  },
  { path: '/services', title: 'Services', parent: '/services', Page: Services },
  { path: '/programs', title: 'Programs', parent: '/services', Page: Programs },
  {
    path: '/mechanical',
    title: 'Mechanical Cost Engineering',
    parent: '/services',
    Page: Mechanical,
  },
  {
    path: '/electronics',
    title: 'Electronics Cost Engineering',
    parent: '/services',
    Page: Electronics,
  },
  {
    path: '/electromechanical',
    title: 'Electromechanical Cost Engineering',
    parent: '/services',
    Page: Electromechanical,
  },
  {
    path: '/beyond',
    title: 'Beyond Technical',
    parent: '/services',
    Page: Beyond,
  },
  {
    path: '/aice',
    title: 'AICE™ — AI-Enabled Cost Engineering',
    parent: '/services',
    Page: AICE,
  },
  {
    path: '/aice/explore',
    title: 'iCost AI | AI-Enabled Cost Engineering Membership',
    parent: '/services',
    Page: AiceExplore,
  },
  {
    path: '/certifications',
    title: 'Certifications',
    parent: '/services',
    Page: Certifications,
  },
  {
    path: '/cea',
    title: 'CEA™ — Cost Engineering Associate',
    parent: '/services',
    Page: CEA,
  },
  {
    path: '/cep',
    title: 'CEP™ — Cost Engineering Practitioner',
    parent: '/services',
    Page: CEP,
  },
  {
    path: '/cee',
    title: 'CEE™ — Cost Engineering Expert',
    parent: '/services',
    Page: CEE,
  },
  {
    path: '/diploma',
    title: 'Professional Diploma',
    parent: '/services',
    Page: Diploma,
  },
  {
    path: '/corporate',
    title: 'Corporate Solutions',
    parent: '/services',
    Page: Corporate,
  },
  {
    path: '/corporate-training',
    title: 'Corporate Training',
    parent: '/services',
    Page: CorporateTraining,
  },
  {
    path: '/capability',
    title: 'Capability Development',
    parent: '/services',
    Page: Capability,
  },
  {
    path: '/hiring',
    title: 'Technical Hiring Support',
    parent: '/services',
    Page: Hiring,
  },
  { path: '/costdex', title: 'CostDEX', parent: '/services', Page: CostDEX },
  {
    path: '/ecosystem',
    title: 'iCost Ecosystem',
    parent: '/ecosystem',
    Page: Ecosystem,
  },
  { path: '/gpt', title: 'iCostGPT', parent: '/ecosystem', Page: IcostGPT },
  {
    path: '/knowledge-hub',
    title: 'iCost Knowledge Hub',
    parent: '/ecosystem',
    Page: KnowledgeHub,
  },
  {
    path: '/article-estimator',
    title: 'Cost Engineer vs. Cost Estimator',
    parent: '/ecosystem',
    Page: ArticleEstimator,
  },
  {
    path: '/article-negotiation',
    title: 'Moving Beyond Supplier Price',
    parent: '/ecosystem',
    Page: ArticleNegotiation,
  },
  {
    path: '/article-ai',
    title: 'How AI Is Changing Cost Engineering',
    parent: '/ecosystem',
    Page: ArticleAi,
  },
  {
    path: '/talent',
    title: 'iCost Talent Connect',
    parent: '/ecosystem',
    Page: Talent,
  },
  { path: '/contact', title: 'Contact', parent: '/contact', Page: Contact },
  { path: '/faq', title: 'FAQ', parent: '/faq', Page: FAQ },
  { path: '/policies', title: 'Policies', parent: '/policies', Page: Policies },
  {
    path: '/icostai',
    title: 'iCost AI',
    parent: '/ecosystem',
    Page: Estimator,
  },
  { path: '/login', title: 'Member Login', Page: Support },
  {
    path: '/verify',
    title: 'Certificate Verification',
    parent: '/services',
    Page: Support,
  },
]
