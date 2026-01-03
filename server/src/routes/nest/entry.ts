export function handleEntry(_req: IncomingMessage, res: ServerResponse): void {
  const apiOriginHasPort = environment.API_ORIGIN.match(/:\d+$/);
  let baseUrl: string;
  if (apiOriginHasPort) {
    baseUrl = environment.API_ORIGIN;
  } else {
    const useHttps = environment.API_ORIGIN.toLowerCase().startsWith('https://');
    const isStandardPort = (useHttps && environment.PROXY_PORT === 443) || (!useHttps && environment.PROXY_PORT === 80);
    baseUrl = isStandardPort ? environment.API_ORIGIN : `${environment.API_ORIGIN}:${environment.PROXY_PORT}`;
  }
  const response = {
    czfe_url: `${baseUrl}/nest/transport`,
    transport_url: `${baseUrl}/nest/transport`,
    direct_transport_url: `${baseUrl}/nest/transport`,
    passphrase_url: `${baseUrl}/nest/passphrase`,
    ping_url: `${baseUrl}/nest/transport`,
    pro_info_url: `${baseUrl}/nest/pro_info`,
    weather_url: `${baseUrl}/nest/weather/v1?query=`,
    upload_url: `${baseUrl}/nest/upload`,
    software_update_url: '',
    server_version: '1.0.0',
    tier_name: 'local',
  };
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(response));
}
