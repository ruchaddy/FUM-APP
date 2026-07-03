import './style.css'
import { injectSpeedInsights } from '@vercel/speed-insights'

// Inject Vercel Speed Insights
injectSpeedInsights()

document.querySelector('#app').innerHTML = `
  <div>
    <h1>FUM App</h1>
    <p>Welcome to FUM App with Vercel Speed Insights!</p>
  </div>
`
