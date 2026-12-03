export const environment = {
  production: true,
  /**
   * Empty: the API is called on the app's own origin, under /api. Vercel forwards those requests to Azure
   * (vercel.json) and `ng serve` to a local API (proxy.conf.json), so the session cookies are first-party.
   */
  apiUrl: ''
};
