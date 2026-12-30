// The page, made of Astryx components. build.mjs renders it to plain HTML, so visitors never download React.
import React from 'react';
import {Button} from '@astryxdesign/core/Button';
import {ChatMessage, ChatMessageBubble, ChatToolCalls} from '@astryxdesign/core/Chat';
import {Dialog} from '@astryxdesign/core/Dialog';
import {Heading} from '@astryxdesign/core/Heading';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Layout, LayoutContent} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {List, ListItem} from '@astryxdesign/core/List';
import {MetadataList, MetadataListItem} from '@astryxdesign/core/MetadataList';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {ToggleButton} from '@astryxdesign/core/ToggleButton';

const h = React.createElement;
const LEGAL = 'Not affiliated with Meta or the apps shown. Meta doesn’t review custom connectors, so check each one before installing.';
const noop = () => {};
const svg = (...paths) => h('svg', {viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true}, ...paths);
const halfMoon = svg(h('circle', {key: 1, cx: 12, cy: 12, r: 9}), h('path', {key: 2, d: 'M12 3v18a9 9 0 0 0 0-18z', fill: 'currentColor'}));

// GitHub's own mark, from their @primer/octicons package.
const githubMark = h('svg', {viewBox: '0 0 24 24', width: 24, height: 24, fill: 'currentColor', 'aria-hidden': true}, h('path', {d: 'M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943'}));

// Hero examples. The question comes from connectors.json. `say` is the start of the real setup prompt; the reply is made up.
const DEMO = [
  {id: 'garmin', signIn: true, say: 'Install garmin-mcp-app as a custom connector named garmin.', reply: 'You averaged a little over seven hours, and Thursday was your best night. Want a day by day view?'},
  {id: 'home-assistant', signIn: true, say: 'Create a custom connector named home-assistant.', reply: 'Two are still on: the kitchen and the hallway. Should I turn them off?'},
  {id: 'splitwise', say: 'Install the Splitwise custom connector for me.', reply: 'Two friends do, both from the cabin trip. Want me to draft a reminder?'},
  {id: 'jellyfin', say: 'Build a custom connector to my Jellyfin server.', reply: 'You have three unwatched films under two hours. Want them sorted by length or by rating?'},
  {id: 'immich', say: 'Build a custom connector to my Immich server.', reply: 'I found two beach days, one in July and one in August. Which one do you want to see?'},
  {id: 'paperless-ngx', say: 'Build a custom connector to my Paperless-ngx.', reply: 'It’s in your scanned documents, filed under Home. Want me to look up the end date?'},
];

const Tile = ({c, px, style}) => h('span', {className: 'tile', style: {background: c.tile, ...style}},
  c.logo ? h('img', {src: c.logo, alt: '', loading: 'lazy', 'data-letter': c.title[0], width: px, height: px, style: {width: c.size, height: c.size}}) : c.title[0]);

// Lucide's icons.
const backIcon = svg(h('path', {key: 1, d: 'm12 19-7-7 7-7'}), h('path', {key: 2, d: 'M19 12H5'}));
const shareIcon = svg(h('circle', {key: 1, cx: 18, cy: 5, r: 3}), h('circle', {key: 2, cx: 6, cy: 12, r: 3}), h('circle', {key: 3, cx: 18, cy: 19, r: 3}), h('path', {key: 4, d: 'm8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98'}));
const tickIcon = svg(h('path', {key: 1, d: 'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z'}), h('path', {key: 2, d: 'm9 12 2 2 4-4'}));
const heartIcon = svg(h('path', {d: 'M12 20.5C5.5 15.5 3 12.3 3 8.8A4.8 4.8 0 0 1 7.8 4C9.6 4 11.1 4.9 12 6.4 12.9 4.9 14.4 4 16.2 4A4.8 4.8 0 0 1 21 8.8c0 3.5-2.5 6.7-9 11.7Z'}));
const copyIcon = svg(h('rect', {key: 1, x: 8, y: 8, width: 14, height: 14, rx: 2}), h('path', {key: 2, d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'}));

// Play/pause for the example chat, in its top bar. app.js swaps the icon.
const PlayPause = () => h('button', {type: 'button', className: 'playpause', 'data-act': 'pause', 'data-paused': 'false',
  'aria-label': 'Pause example', title: 'Pause example', style: {visibility: 'hidden'}},
  h('svg', {className: 'icon-pause', viewBox: '0 0 24 24', width: 20, height: 20, fill: 'currentColor', 'aria-hidden': true},
    h('rect', {x: 6, y: 5, width: 4, height: 14, rx: 1}), h('rect', {x: 14, y: 5, width: 4, height: 14, rx: 1})),
  h('svg', {className: 'icon-play', viewBox: '0 0 24 24', width: 20, height: 20, fill: 'currentColor', 'aria-hidden': true},
    h('path', {d: 'M8 5.5v13a1 1 0 0 0 1.52.86l11-6.5a1 1 0 0 0 0-1.72l-11-6.5A1 1 0 0 0 8 5.5z'})));

const STEPS = [
  ['Pick a connector', 'See what it does and what you’ll need before you start.'],
  ['Send the prompt to Muse', 'Open it in Muse, or copy it and paste it in.'],
  ['Add your key in the secure form', 'Muse checks that it works. Never paste a key into a chat.'],
];

// Marks an app from Muse's own connector list, as opposed to one you set up with a prompt.
const Official = props => h('span', {className: 'pill official', ...props}, tickIcon, 'Official');

// One setup step in the example chat, in both of its states. app.js shows the one that applies.
const Step = ({name, doing, did}) => h('div', {className: 'step', 'data-step': name},
  h('div', {className: 'doing', hidden: true}, h(ChatToolCalls, {calls: [{name: doing, status: 'running'}]})),
  h('div', {className: 'did'}, h(ChatToolCalls, {calls: [{name: did, status: 'complete'}]})));

// The chat sets one app up and answers a question with it, while the steps below light up. Without JavaScript it is shown finished.
const Hero = ({connectors, master}) => {
  const demos = DEMO.filter(d => connectors[d.id]?.ask).map(d => ({...d, ...connectors[d.id], ...d}));
  const first = demos[0];
  const bubble = (sender, name, text) => h('div', {'data-chat': name}, h(ChatMessage, {sender}, h(ChatMessageBubble, {variant: sender === 'user' ? 'filled' : 'ghost'}, text)));
  return h('section', {className: 'hero wrap'},
    h('div', {className: 'pitch'},
      h(Heading, {level: 1}, 'Connect your apps to Muse'),
      h(Text, {as: 'p', display: 'block', type: 'large', weight: 'normal', color: 'secondary'}, 'Send one prompt. Muse builds the connection, asks for your key in a secure form, and checks that it works.'),
      h('div', {className: 'cta'},
        h(Button, {label: 'Copy master prompt', variant: 'primary', size: 'lg', icon: copyIcon, 'data-act': 'master'}),
        h(Button, {label: 'Browse connectors', variant: 'secondary', size: 'lg', href: '#connectors'})),
      h('p', {className: 'master-note', role: 'status'}, h('span', null, 'Not sure where to start? Paste the master prompt into Muse and it picks the 10 connectors that suit you best.'), ' ',
        h('a', {href: 'https://muse.ai/', target: '_blank', rel: 'noopener', hidden: true}, 'Open Muse')),
      h('details', {className: 'master'}, h('summary', null, 'See the prompt'), h('div', {className: 'text', tabIndex: 0}, master)),
      h('div', {className: 'examples', role: 'group', 'aria-label': 'Example conversations'}, demos.map((d, i) =>
        h('button', {key: d.id, type: 'button', 'aria-pressed': !i, 'aria-label': d.title, title: d.title, 'data-app': d.title, 'data-say': d.say, 'data-ask': d.ask, 'data-reply': d.reply, 'data-sign-in': d.signIn}, h(Tile, {c: d, px: 44}))))),
    h('div', {className: 'chat', role: 'group', 'aria-label': 'Example conversation'},
      h('div', {className: 'chat-top'}, h('span', null, 'Example'),
        h('span', {className: 'chat-top-right'},
          h('span', {className: 'chat-app'}, demos.map((d, i) => h('span', {key: d.id, hidden: !!i}, h(Tile, {c: d, px: 28}), d.title))),
          h(PlayPause))),
      h('div', {className: 'log', 'aria-hidden': true},
        bubble('user', 'say', first.say),
        h('div', {'data-chat': 'steps'},
          h(Step, {name: 'build', doing: `Building the ${first.title} connector`, did: `Built the ${first.title} connector`}),
          h(Step, {name: 'access', doing: 'Waiting for your sign-in', did: 'Signed in securely'}),
          h(Step, {name: 'check', doing: 'Checking that it works', did: 'Checked. It works.'})),
        bubble('user', 'ask', first.ask),
        bubble('assistant', 'reply', first.reply)),
      h('div', {className: 'composer', 'aria-hidden': true}, h('span', null, h('span', {className: 'typed'}, 'Message Muse'), h('span', {className: 'caret', hidden: true})),
        h('span', {className: 'send'}, svg(h('path', {key: 1, d: 'M12 19V5M5 12l7-7 7 7'}))))),
    h('section', {className: 'how', id: 'how', 'aria-labelledby': 'how-title'},
      h('h2', {className: 'sr', id: 'how-title'}, 'How it works'),
      h('ol', null, STEPS.map(([title, text], i) => h('li', {key: title, className: i < 2 ? 'past' : 'past on'}, h(Heading, {level: 3}, title), h(Text, {as: 'p', display: 'block', color: 'secondary'}, text))))));
};

const ThemeMenu = ({themes, id = 'themes'}) => h('div', {id, className: 'themes', popover: 'auto', role: 'dialog', 'aria-label': 'Theme'},
  h('div', {className: 'modes', role: 'group', 'aria-label': 'Light or dark'},
    [['', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([value, label]) =>
      h('button', {key: value, type: 'button', 'aria-pressed': !value, 'data-mode-choice': value}, label))),
  h('div', {className: 'looks', role: 'group', 'aria-label': 'Theme'},
    themes.map(t => h('button', {key: t.slug, type: 'button', 'aria-pressed': t.slug === 'muse', 'data-theme-choice': t.slug, 'data-only': t.only},
      h('span', {className: 'swatch', style: {background: `linear-gradient(135deg, ${t.body} 50%, ${t.accent} 50%)`}}), t.name))));

// The one header every page shares: brand, How it works, Connectors, Changelog, GitHub, Theme.
// Only the active link's underline differs between pages.
export const Header = ({themes, repo, active, home, menuId = 'themes', className}) => h(React.Fragment, null,
  h('header', {className: `top wrap${className ? ` ${className}` : ''}`},
    h('a', {className: 'brand', href: '/'}, h('img', {src: '/favicon.svg', alt: '', width: 36, height: 36}), h('span', null, 'Muse Custom Connectors')),
    h('nav', null,
      h('a', {href: home ? '#how' : '/#how', 'aria-current': active === 'how' ? 'page' : undefined}, 'How it works'),
      h('a', {href: home ? '#connectors' : '/#connectors', 'aria-current': active === 'connectors' ? 'page' : undefined}, 'Connectors'),
      h('a', {href: '/changelog/', 'aria-current': active === 'changelog' ? 'page' : undefined}, 'Changelog'),
      h('a', {className: 'gh', href: repo, 'aria-label': 'GitHub repository'}, githubMark),
      h('button', {type: 'button', className: 'theme-btn', 'aria-label': 'Theme', popoverTarget: menuId}, halfMoon, h('span', {dir: 'ltr'}, 'Theme')))),
  h(ThemeMenu, {themes, id: menuId}));

// One connector in full, and the only place its details are laid out. On a wide screen it sits beside the list; on a phone it
// opens over the page. On the list page app.js fills it in; a connector's own page arrives filled in (c, near).
const Near = ({id, c}) => h('li', null, h('a', {href: `/connectors/${id}/`, 'data-id': id}, h(Tile, {c, px: 44}), h('span', null, h('b', null, c.title), h('span', null, c.ask || c.does))));
const Details = ({c, near = [], themes, repo}) => {
  const f = name => ({'data-f': name, children: c?.[name] ?? ''}), item = (label, value, more) => h(MetadataListItem, {label, ...more}, value);
  return h(Dialog, {isOpen: false, onOpenChange: noop, width: 560, maxHeight: '100dvh', padding: 0, 'aria-labelledby': 'sheet-title'},
    h(Layout, {
      height: 'auto',
      content: h(LayoutContent, {padding: 0},
        h('div', {className: 'sheet'},
          themes && h(Header, {themes, repo, active: 'connectors', menuId: 'themes-sheet', className: 'sheet-header'}),
          h('div', {className: 'close'}, h(Button, {label: 'Back to list', size: 'lg', icon: backIcon, href: '/#connectors'})),
          h('div', {className: 'sheet-top'}, c ? h(Tile, {c}) : h('span', {className: 'tile'}),
            h('div', null, h(Heading, {level: 2, id: 'sheet-title', tabIndex: -1}, c?.title),
              h('div', {className: 'sheet-pills'}, h(Official, {hidden: !c?.official}),
                h('span', {className: 'pill tag', 'data-pill': 'category', hidden: !c || c.official || !c.category, ...f('category'), children: c?.official ? '' : c?.category ?? ''}),
                h('span', {className: 'pill tag', 'data-pill': 'scope', hidden: !c?.scope, ...f('scope')})),
              h(Text, {as: 'p', display: 'block', color: 'secondary', ...f('about')}))),
          h('div', {className: 'try-asking', hidden: c && !c.ask}, h(Text, {as: 'p', display: 'block', color: 'secondary'}, 'Then you can ask'),
            h(ChatMessage, {sender: 'user'}, h(ChatMessageBubble, f('ask')))),
          h('div', {className: 'actions'},
            h(Button, {label: c && !c.prompt ? 'Read the source' : c?.official ? 'Connect in Muse' : 'Open in Muse', variant: 'primary', size: 'lg', href: c ? c.prompt ? `https://muse.ai/?prompt=${encodeURIComponent(c.prompt)}` : c.source : '#', target: '_blank', rel: 'noopener', 'data-act': 'open'}),
            h(Button, {label: 'Copy prompt', size: 'lg', icon: copyIcon, 'data-act': 'copy', hidden: c?.official || (c && !c.prompt)}),
            h(Button, {label: 'Share', size: 'lg', icon: shareIcon, 'data-act': 'share'})),
          h('p', {className: 'paste', hidden: true}),
          h('p', {className: 'fail', role: 'status', hidden: true}),
          h('div', {className: 'ready', hidden: !c?.official},
            h(MetadataList, {label: {position: 'top'}},
              item('How to connect', 'Muse already supports this app, so there is no prompt to set up. Use the button above, or find it in Muse under Settings, then Connectors.'),
              item('Signing in', 'If the app needs an account, sign in on its own page. Never paste a password or key into a chat.'),
              item('Availability', 'Varies by country and account. This list isn’t from Meta.'))),
          h('div', {className: 'setup', hidden: c?.official},
            h(MetadataList, {label: {position: 'top'}},
              item('You’ll need', h('span', f('need'))),
              item('Permissions', h('span', f('scope'))),
              item('Status', h('span', f('status'))),
              item('Good to know', h('span', f('note')))),
            h('section', {className: 'prompt', hidden: c && !c.prompt, 'aria-labelledby': 'prompt-title'},
              h(Heading, {level: 3, id: 'prompt-title'}, 'Setup prompt'),
              h(Text, {as: 'p', display: 'block', color: 'secondary', className: 'swap'}, h('span', {hidden: c && !/<[^>]+>/.test(c.prompt)}, 'You don’t need to edit it. Muse asks you for any part in <brackets>. '), 'Enter keys only in the secure form Muse shows, never in a chat.'),
              h('div', {className: 'text', tabIndex: 0, ...f('prompt')})),
            h('p', {className: 'source'}, h(Link, {href: c?.source || '#', hidden: c && !(c.prompt && c.source), target: '_blank', rel: 'noopener', hasUnderline: true}, 'Check the source'),
              h('span', {className: 'credit', hidden: !c?.credit}, c?.creditUrl ? h('a', {href: c.creditUrl, target: '_blank', rel: 'noopener'}, c.credit) : c?.credit)),
          ),
          h('section', {className: 'near', hidden: !near.length, 'aria-labelledby': 'near-title'},
            h(Heading, {level: 3, id: 'near-title'}, 'Similar apps'),
            h('ul', {role: 'list'}, near.map(([id, o]) => h(Near, {key: id, id, c: o})))),
          h('p', {className: 'legal'}, LEGAL))),
    }));
};

const Footer = () => h('footer', null, h('div', {className: 'wrap'}, h(Text, {as: 'p', display: 'block', color: 'secondary', type: 'supporting'},
  LEGAL),
  h('a', {className: 'pill pill-action sponsor', href: 'https://github.com/sponsors/JaiminBrahmbhatt', target: '_blank', rel: 'noopener'}, heartIcon, 'Sponsor')));

// A connector's own page: the same details as on the list page. On a wide screen app.js then brings in the rest of the site around it.
export const Solo = ({c, near, count, themes, repo}) => h(React.Fragment, null,
  h(Header, {themes, repo, active: 'connectors'}),
  h('main', null, h('section', {className: 'wrap', id: 'connectors', 'aria-labelledby': 'sheet-title'},
    h('div', {className: 'split'}, h('div', {className: 'side'}, h('noscript', null, h('a', {href: '/#connectors'}, `See all ${count} connectors`))), h(Details, {c, near, themes, repo})))),
  h(Footer));

export const Page = ({connectors, all, themes, repo, master}) => h(React.Fragment, null,
  h(Header, {themes, repo, home: true}),
  h('main', null,
    h(Hero, {connectors, master}),
    h('section', {className: 'wrap', id: 'connectors', 'aria-labelledby': 'connectors-title'},
      h(Heading, {level: 2, id: 'connectors-title'}, 'Connectors'),
      h(Text, {as: 'p', display: 'block', color: 'secondary', className: 'list-note'}, `${all.length} apps. Muse already supports the ones marked Official, and you add the rest with a prompt. Missing one? `,
        h(Link, {href: `${repo}/issues/new?template=connector-request.yml`, target: '_blank', rel: 'noopener', hasUnderline: true}, 'Request a connector'), ' or ',
        h(Link, {href: `${repo}/issues?q=is%3Aissue+is%3Aopen+label%3Aenhancement`, target: '_blank', rel: 'noopener', hasUnderline: true}, 'vote on open requests'), '.'),
      h('div', {className: 'split'},
        h('div', {className: 'side'},
          h('div', {className: 'search', hidden: true},
            h(TextInput, {label: 'Search connectors', isLabelHidden: true, type: 'search', startIcon: 'search', size: 'lg', placeholder: 'App name or what you need', autoComplete: 'off', value: '', onChange: noop}),
            h('p', {className: 'hint tries'}, 'Try ', ['fitness', 'movies', 'money'].map(word => h('button', {key: word, type: 'button', className: 'as-link'}, word))),
            h('p', {className: 'hint found', role: 'status', hidden: true}, h('span'), h('button', {type: 'button', className: 'as-link'}, 'Clear'))),
          h('div', {className: 'scroll'},
            h(List, {className: 'list short'}, all.map(([id, c]) =>
              h(ListItem, {key: id, href: `/connectors/${id}/`, 'data-id': id, 'data-keys': c.keys.trim() || undefined, 'data-more': c.ask ? c.does : undefined,
                label: h(React.Fragment, null, h('span', {className: 'name'}, c.title), c.official && h(React.Fragment, null, ' ', h(Official))), description: c.ask || c.does, startContent: h(Tile, {c, px: 44})}))),
            h('p', {className: 'all'}, h('button', {type: 'button', className: 'pill pill-action'}, `Show all ${all.length} apps`)),
            h('p', {className: 'none', hidden: true}, 'Nothing for that yet. Try an everyday word like music or money, or ',
              h(Link, {href: `${repo}/issues/new?template=connector-request.yml`, target: '_blank', rel: 'noopener', hasUnderline: true}, 'request it on GitHub'), '.'))),
        h(Details, {themes, repo})))),
  h(Footer));
