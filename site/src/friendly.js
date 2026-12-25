// Plain-language copy and logos for the shelf, keyed by catalog id and listed in shelf order.
// A connector that isn't here still shows up: it uses its catalog summary, auth and risk text
// and the default character.
export const friendly = {
  'home-assistant': {
    name: 'Home Assistant', does: 'Check and control your smart home.',
    need: 'your server address and sign-in.', note: 'keep locks, garage doors and alarms unshared.',
    logo: 'home-assistant.png', size: '66%',
  },
  immich: {
    name: 'Immich', does: 'Find photos, albums and people in your library.',
    need: 'your server address and an API key.', note: 'give the key read-only access.',
    logo: 'immich.svg', size: '84%',
  },
  jellyfin: {
    name: 'Jellyfin', does: 'Browse your movies and shows.',
    need: 'your server address and an API key.', note: 'this key is close to admin access, so keep it private.',
    logo: 'jellyfin.svg', size: '66%',
  },
  seerr: {
    name: 'Seerr', does: 'Ask for a movie or show and Muse requests it on your server.',
    need: 'your server address, an API key and a limited Seerr user.',
    note: 'the key alone has admin access. The limited user keeps Muse in bounds.',
    logo: 'seerr.svg', size: '70%',
  },
  'paperless-ngx': {
    name: 'Paperless-ngx', does: 'Search your scanned documents.',
    need: 'your server address and a token.', note: 'set up a separate user for Muse and start read-only.',
    logo: 'paperless-ngx.svg', size: '68%',
  },
  n8n: {
    name: 'n8n', does: 'Run the workflows you choose.',
    need: 'your server address and sign-in.', note: 'share only a few. A workflow can do anything its logins allow.',
    logo: 'n8n.svg', size: '76%',
  },
  composio: {
    name: 'Composio', does: 'Reach many apps through one connection.',
    need: 'a Composio API key.', note: 'one key reaches every app you link there, so link only what you need.',
    logo: 'composio.png', size: '100%', tile: '#171614',
  },
  wati: {
    name: 'Wati', does: 'Work with WhatsApp contacts, chats and campaigns.',
    need: 'your Wati sign-in.', note: 'Muse can message customers. Read each draft before it goes out.',
  },
  openlore: {
    name: 'OpenLore', does: 'Search your team’s knowledge base.',
    need: 'your server address and a read-only token.', note: 'your server will be on the public internet, so require sign-in.',
    logo: 'openlore.svg', size: '100%',
  },
  macro102: {
    name: 'macro102', does: 'Ask questions of an open economics textbook.',
    need: 'nothing. It’s free and public.', note: 'a safe one to try first.',
    logo: 'macro102.png', size: '100%', tile: '#0b1425',
  },
  'muse-china-shopping': {
    name: 'China Shopping', does: 'Compare prices on Taobao, JD and Pinduoduo.',
    need: 'a Haina API key, which needs approval.', note: 'it can’t order or pay. Check the final price on the product page.',
    character: 'bag',
  },
  'pi-muse-connector': {
    name: 'Pi Muse', does: 'Hand coding tasks to the Pi agent on your computer.',
    need: 'Pi running at a public web address.',
    note: 'high risk. It runs code on your machine with weak protection, so read the source first.',
    logo: 'pi.svg', size: '92%', tile: '#0c1440',
  },
};
