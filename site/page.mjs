// The page, made of Astryx components. build.mjs renders it to plain HTML, so visitors never download React.
import React from 'react';
import {Button} from '@astryxdesign/core/Button';
import {Dialog} from '@astryxdesign/core/Dialog';
import {Heading} from '@astryxdesign/core/Heading';
import {Icon} from '@astryxdesign/core/Icon';
import {IconButton} from '@astryxdesign/core/IconButton';
import {Layout, LayoutContent, LayoutFooter} from '@astryxdesign/core/Layout';
import {Link} from '@astryxdesign/core/Link';
import {List, ListItem} from '@astryxdesign/core/List';
import {MetadataList, MetadataListItem} from '@astryxdesign/core/MetadataList';
import {Text} from '@astryxdesign/core/Text';
import {TextInput} from '@astryxdesign/core/TextInput';
import {ToggleButton} from '@astryxdesign/core/ToggleButton';

const h = React.createElement;
const noop = () => {};
const svg = (...paths) => h('svg', {viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true}, ...paths);
const halfMoon = svg(h('circle', {key: 1, cx: 12, cy: 12, r: 9}), h('path', {key: 2, d: 'M12 3v18a9 9 0 0 0 0-18z', fill: 'currentColor'}));

// GitHub's own mark, from their @primer/octicons package.
const githubMark = h('svg', {viewBox: '0 0 24 24', width: 24, height: 24, fill: 'currentColor', 'aria-hidden': true}, h('path', {d: 'M10.226 17.284c-2.965-.36-5.054-2.493-5.054-5.256 0-1.123.404-2.336 1.078-3.144-.292-.741-.247-2.314.09-2.965.898-.112 2.111.36 2.83 1.01.853-.269 1.752-.404 2.853-.404 1.1 0 1.999.135 2.807.382.696-.629 1.932-1.1 2.83-.988.315.606.36 2.179.067 2.942.72.854 1.101 2 1.101 3.167 0 2.763-2.089 4.852-5.098 5.234.763.494 1.28 1.572 1.28 2.807v2.336c0 .674.561 1.056 1.235.786 4.066-1.55 7.255-5.615 7.255-10.646C23.5 6.188 18.334 1 11.978 1 5.62 1 .5 6.188.5 12.545c0 4.986 3.167 9.12 7.435 10.669.606.225 1.19-.18 1.19-.786V20.63a2.9 2.9 0 0 1-1.078.224c-1.483 0-2.359-.808-2.987-2.313-.247-.607-.517-.966-1.034-1.033-.27-.023-.359-.135-.359-.27 0-.27.45-.471.898-.471.652 0 1.213.404 1.797 1.235.45.651.921.943 1.483.943.561 0 .92-.202 1.437-.719.382-.381.674-.718.944-.943'}));

// Hero picture: where each app sits (x, y) on a 480 x 420 canvas, wired to Muse in the middle.
const HERO = {
  'home-assistant': [74, 72], immich: [240, 44], jellyfin: [406, 78],
  openlore: [44, 212], n8n: [436, 218],
  seerr: [80, 348], 'paperless-ngx': [240, 376], composio: [400, 350],
};

const Tile = ({c, px, style}) => h('span', {className: 'tile', style: {background: c.tile, ...style}},
  c.logo ? h('img', {src: c.logo, alt: '', loading: 'lazy', 'data-letter': c.title[0], width: px, height: px, style: {width: c.size, height: c.size}}) : c.title[0]);

// Lucide's copy icon.
const copyIcon = svg(h('rect', {key: 1, x: 8, y: 8, width: 14, height: 14, rx: 2}), h('path', {key: 2, d: 'M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2'}));

const Hero = ({connectors, repo, master}) => {
  const spots = Object.entries(HERO).filter(([id]) => connectors[id]);
  return h('section', {className: 'hero wrap'},
    h('div', {className: 'pitch'},
      h(Heading, {level: 1}, 'Connect your apps to Muse'),
      h(Text, {as: 'p', display: 'block', type: 'large', weight: 'normal', color: 'secondary'}, 'Pick an app and send its setup prompt. Muse builds the connection and checks that it works.'),
      h('div', {className: 'cta'},
        h(Button, {label: 'Copy master prompt', variant: 'primary', size: 'lg', icon: copyIcon, 'data-act': 'master'}),
        h(Button, {label: 'Browse connectors', variant: 'secondary', size: 'lg', href: '#connectors'})),
      h('p', {className: 'master-note', role: 'status'}, h('span', null, 'Not sure where to start? Paste the master prompt into Muse and it picks the 10 connectors that suit you best.'), ' ',
        h('a', {href: 'https://muse.ai/', target: '_blank', rel: 'noopener', hidden: true}, 'Open Muse')),
      h('details', {className: 'master'}, h('summary', null, 'See the prompt'), h('div', {className: 'text', tabIndex: 0}, master))),
    h('div', {className: 'map', 'aria-hidden': true},
      h('svg', {viewBox: '0 0 480 420', fill: 'none'},
        h('defs', null, h('linearGradient', {id: 'wire', gradientUnits: 'userSpaceOnUse', x1: 40, y1: 40, x2: 440, y2: 380},
          h('stop', {className: 'w1'}), h('stop', {className: 'w2', offset: .5}), h('stop', {className: 'w3', offset: 1}))),
        h('g', {stroke: 'url(#wire)', strokeWidth: 2.5, strokeLinecap: 'round'}, spots.map(([id, [x, y]]) =>
          h('path', {key: id, pathLength: 1, d: Math.abs(x - 240) > 20 ? `M${x} ${y}Q${x} ${(y + 210) >> 1} 240 210` : `M${x} ${y}V210`})))),
      spots.map(([id, [x, y]]) => h(Tile, {key: id, c: connectors[id], px: 72, style: {left: `${(x / 4.8).toFixed(1)}%`, top: `${(y / 4.2).toFixed(1)}%`}})),
      h('span', {className: 'hub'}, 'Muse')));
};

const ThemeMenu = ({themes}) => h('div', {id: 'themes', popover: 'auto', role: 'dialog', 'aria-label': 'Theme'},
  h('div', {className: 'modes', role: 'group', 'aria-label': 'Light or dark'},
    [['', 'Auto'], ['light', 'Light'], ['dark', 'Dark']].map(([value, label]) =>
      h(ToggleButton, {key: value, label, isPressed: !value, 'data-mode-choice': value}, label))),
  h('div', {className: 'looks', role: 'group', 'aria-label': 'Theme'},
    themes.map(t => h(ToggleButton, {key: t.slug, label: t.name, isPressed: t.slug === 'muse', 'data-theme-choice': t.slug, 'data-only': t.only,
      icon: h('span', {className: 'swatch', style: {background: `linear-gradient(135deg, ${t.body} 50%, ${t.accent} 50%)`}})}, t.name))));

const Details = () => h(Dialog, {isOpen: false, onOpenChange: noop, width: 560, maxHeight: 'calc(100dvh - 32px)', padding: 0, 'aria-labelledby': 'sheet-title'},
  h(Layout, {
    height: 'auto',
    content: h(LayoutContent, {padding: 0},
      h('div', {className: 'sheet'},
        h('div', {className: 'sheet-top'}, h('span', {className: 'tile'}),
          h('div', null, h(Heading, {level: 2, id: 'sheet-title', tabIndex: -1}), h(Text, {as: 'p', display: 'block', 'data-f': 'does'})),
          h('div', {className: 'close'}, h(IconButton, {label: 'Close', variant: 'ghost', size: 'lg', icon: h(Icon, {icon: 'close'})}))),
        h(MetadataList, {label: {position: 'top'}},
          h(MetadataListItem, {label: 'Permissions'}, h('span', {'data-f': 'scope'})),
          h(MetadataListItem, {label: 'You’ll need'}, h('span', {'data-f': 'need'})),
          h(MetadataListItem, {label: 'Good to know'}, h('span', {'data-f': 'note'}))),
        h('section', {className: 'prompt', 'aria-labelledby': 'prompt-title'},
          h(Heading, {level: 3, id: 'prompt-title'}, 'Setup prompt'),
          h(Text, {as: 'p', display: 'block', color: 'secondary', className: 'swap'}, 'Swap the parts in <brackets> for your own details.'),
          h('div', {className: 'text', 'data-f': 'prompt', tabIndex: 0})),
        h('p', {className: 'source'}, h(Link, {href: '#', target: '_blank', rel: 'noopener', hasUnderline: true}, 'Check the source')))),
    footer: h(LayoutFooter, {padding: 0},
      h('p', {className: 'paste', hidden: true}, 'Open in Muse also copies the prompt. If the chat is empty, paste it in.'),
      h('p', {className: 'fail', role: 'status', hidden: true}),
      h('div', {className: 'actions'},
        h(Button, {label: 'Open in Muse', variant: 'primary', size: 'lg', href: '#', target: '_blank', rel: 'noopener', 'data-act': 'open'}),
        h(Button, {label: 'Copy prompt', size: 'lg', 'data-act': 'copy'}),
        h(Button, {label: 'Share', size: 'lg', 'data-act': 'share'}))),
  }));

const STEPS = [
  ['Pick a connector', 'See what it does and what you’ll need before you start.'],
  ['Send the prompt to Muse', 'Open it in Muse, or copy it and paste it in.'],
  ['Add your key in the secure form', 'Muse checks that it works. Never paste a key into a chat.'],
];

export const Page = ({connectors, official, themes, repo, master}) => h(React.Fragment, null,
  h('header', {className: 'top wrap'},
    h('a', {className: 'brand', href: './'}, h('img', {src: 'favicon.svg', alt: '', width: 36, height: 36}), h('span', null, 'Muse Custom Connectors')),
    h('nav', null, h('a', {href: '#how'}, 'How it works'), h(IconButton, {label: 'GitHub repository', variant: 'ghost', size: 'lg', href: repo, icon: githubMark}),
      h(Button, {label: 'Theme', icon: halfMoon, size: 'lg', popoverTarget: 'themes'}))),
  h(ThemeMenu, {themes}),
  h('main', null,
    h(Hero, {connectors, repo, master}),
    h('section', {className: 'wrap', id: 'connectors', 'aria-labelledby': 'connectors-title'},
      h('div', {className: 'bar'},
        h(Heading, {level: 2, id: 'connectors-title'}, 'Connectors'),
        h('div', {className: 'search', hidden: true},
          h(TextInput, {label: 'Search connectors', isLabelHidden: true, type: 'search', startIcon: 'search', size: 'lg', placeholder: 'Search apps or photos…', autoComplete: 'off', value: '', onChange: noop}))),
      h(Text, {as: 'p', display: 'block', color: 'secondary', className: 'tabs-note'}, 'Community has connectors you set up with a prompt. Official lists apps Muse already supports, so check there first. Missing one? ',
        h(Link, {href: `${repo}/issues/new?template=connector-request.yml`, target: '_blank', rel: 'noopener', hasUnderline: true}, 'Request a connector'), ' or ',
        h(Link, {href: `${repo}/issues?q=is%3Aissue+is%3Aopen+label%3Aenhancement`, target: '_blank', rel: 'noopener', hasUnderline: true}, 'vote on open requests'), '.'),
      h('div', {className: 'tabs', role: 'tablist', 'aria-label': 'Connector type'},
        h('button', {type: 'button', role: 'tab', id: 'tab-community', 'aria-controls': 'panel-community', 'aria-selected': 'true', 'data-tab': 'community', 'data-label': 'Community'}, `Community (${Object.keys(connectors).length})`),
        h('button', {type: 'button', role: 'tab', id: 'tab-official', 'aria-controls': 'panel-official', tabIndex: -1, 'aria-selected': 'false', 'data-tab': 'official', 'data-label': 'Official'}, `Official (${official.connectors.length})`)),
      h('div', {'data-panel': 'community', id: 'panel-community', role: 'tabpanel', 'aria-labelledby': 'tab-community'}, h(List, {className: 'list'}, Object.entries(connectors).map(([id, c]) =>
        h(ListItem, {key: id, href: `#${id}`, 'data-text': c.text, label: c.title, description: h('span', null, c.does, ' ', h('span', {className: 'pill pill-sm'}, c.scope)), startContent: h(Tile, {c, px: 56})})))),
      h('div', {'data-panel': 'official', id: 'panel-official', role: 'tabpanel', 'aria-labelledby': 'tab-official', hidden: true},
        h(Text, {as: 'p', display: 'block', color: 'secondary', className: 'official-note'},
          'Apps Muse already supports. ', h('span', {className: 'official-how'}, 'Tap Connect to open Muse and start connecting.'), ' You can also find them in Muse under Settings, then Connectors. Availability varies by country and account, and this list isn’t from Meta.'),
        h('ul', {className: 'list official-list'}, official.connectors.map((c, i) =>
          h('li', {key: c.name, className: i < 24 ? undefined : 'more', 'data-text': `${c.name} ${c.does}`.toLowerCase()},
            h(Tile, {c: {logo: c.logo, size: '80%', tile: c.tile ? c.tile : c.logo ? '#fff' : ['#d9f5ef', '#dfe8ff', '#eae2ff', '#ffe1f3'][[...c.name].reduce((n, ch) => n + ch.codePointAt(0), 0) % 4], title: c.name}, px: 56}),
            h('span', null, h('span', {className: 'official-name'}, c.name), h('span', {className: 'official-does'}, c.does)),
            h('a', {className: 'pill pill-action', href: `https://muse.ai/?prompt=${encodeURIComponent(`Connect my ${c.name} account`)}`, target: '_blank', rel: 'noopener', 'aria-label': `Connect ${c.name}`}, 'Connect')))),
        h('p', {className: 'all'}, h('button', {type: 'button', className: 'pill pill-action'}, `Show all ${official.connectors.length} apps`))),
      h('p', {className: 'elsewhere', role: 'status', hidden: true}, h('button', {type: 'button', className: 'pill pill-action'}), ' No matches in this tab.'),
      h('p', {className: 'none', role: 'status', hidden: true}, 'Nothing matches that. Try an app name, or ',
        h(Link, {href: `${repo}/issues/new?template=connector-request.yml`, target: '_blank', rel: 'noopener', hasUnderline: true}, 'request it on GitHub'), '.')),
    h('section', {className: 'wrap how', id: 'how'},
      h(Heading, {level: 2}, 'How it works'),
      h('ol', null, STEPS.map(([title, text]) => h('li', {key: title}, h(Heading, {level: 3}, title), h(Text, {as: 'p', display: 'block', color: 'secondary'}, text)))))),
  h('footer', {className: 'wrap'}, h(Text, {as: 'p', display: 'block', color: 'secondary', type: 'supporting'},
    'Independent community project, not affiliated with Meta or the apps shown. Logos belong to their owners. Meta doesn’t review custom connectors, so check each one before you install it. ', h(Link, {href: 'https://github.com/sponsors/JaiminBrahmbhatt', target: '_blank', rel: 'noopener', hasUnderline: true}, 'Support this project'), '.')),
  h(Details));
