import Keycloak from 'keycloak-js';

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEYCLOAK_URL || 'http://localhost:8181',
  realm: 'test-app',
  clientId: 'test-app-client',
});

export default keycloak;
