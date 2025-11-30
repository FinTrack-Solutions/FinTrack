import Keycloak from "keycloak-js";

export const keycloak = new Keycloak({
  clientId: "frontend-client",
  url: "https://auth.fintrack.bartolassi.me/",
  realm: "FinTrack Auth",
});