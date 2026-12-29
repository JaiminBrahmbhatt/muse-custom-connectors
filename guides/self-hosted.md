# Self-hosted connector pattern

Most self-hosted recipes in this catalog share the same shape. Get these four things right and each individual recipe stays short.

## 1. An HTTPS hostname Muse can reach

Muse runs in the cloud, so `localhost` and LAN addresses do not work. Muse also only injects a saved API key into HTTPS requests to a registered hostname, never to an IP address or plain HTTP.

Options, roughly in order of preference:

- **Tailscale**: join Muse to your tailnet, or share the server device to the tailnet Muse joined, and expose the service with Tailscale Serve on its MagicDNS name, for example `https://nas.<your-tailnet>.ts.net:8443`. Nothing becomes public. If status calls time out and no devices are visible, Muse probably joined a different tailnet than the server.
- **Reverse proxy with a real certificate**: a public hostname with TLS and authentication in front. Simpler to reach, but now the service is on the internet, so auth and updates matter much more.
- **Tunnel**: a Cloudflare Tunnel or similar gives a public HTTPS URL without port forwarding. Same internet-exposure caution.

Some connectors are a small server you run yourself in the cloud, so they have a public HTTPS address from the start:

- **Your own copy on Cloudflare, Vercel or AWS**: deploy it to your own account from the project's own instructions. The setup prompt tells Muse to walk you through this. Keys for other services go into that host's secret settings, and Muse gets only the token or sign-in that protects your copy.

## 2. A dedicated, least-privilege credential

Create a separate user or scoped API key for Muse where the service supports it: read-only if that covers the job, Request-only for Seerr, exposed-entities-only for Home Assistant. If the service has one admin key, look for a header or setting that attributes and limits calls, the way Seerr uses `X-Api-User`, and make the recipe require it on every call.

## 3. Secure entry only

The credential goes in Muse's secure form and nowhere else: not chat, not a file, not a script, not a log. Helpers use the surrogate mechanism from the custom connector setup skill, and Muse swaps in the real credential only on an approved request to the registered host. Disable redirects on authenticated requests.

## 4. Read-only verification before writes

Every recipe starts with a harmless call: status, list tools, list albums, search. Both the connection and the credential placement are proven before Muse changes anything. After a failed or timed-out write, check current state before retrying, because the first attempt may have completed.
