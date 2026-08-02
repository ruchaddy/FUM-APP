import { injectSpeedInsights } from '@vercel/speed-insights';
import './style.css';

injectSpeedInsights();

document.querySelector('#app').innerHTML = `
  <section class="hero">
    <p class="eyebrow">FUM App</p>
    <h1>Welcome to FUM App</h1>
    <p>Your Vercel deployment is ready.</p>
  </section>
`;
