// ===== VERCEL SPEED INSIGHTS INITIALIZATION =====
// This file initializes Vercel Speed Insights for performance monitoring
// Documentation: https://vercel.com/docs/speed-insights

import { injectSpeedInsights } from '../node_modules/@vercel/speed-insights/dist/index.mjs';

// Initialize Speed Insights
// The script will automatically track Core Web Vitals and performance metrics
injectSpeedInsights({
  // Enable debug mode in development for troubleshooting
  debug: true,
  
  // Optional: Sample rate (1 = 100% of events tracked)
  // sampleRate: 1,
  
  // Optional: Custom route tracking
  // route: window.location.pathname,
  
  // Optional: Middleware to modify events before sending
  // beforeSend: (event) => {
  //   // You can modify or filter events here
  //   return event;
  // }
});
