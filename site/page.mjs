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

// Hero picture: where each app sits (x, y) on a 480 x 420 canvas, wired to Muse in the middle.
const HERO = {
  'home-assistant': [74, 72], immich: [240, 44], jellyfin: [406, 78],
  openlore: [44, 212], n8n: [436, 218],
  seerr: [80, 348], 'paperless-ngx': [240, 376], composio: [400, 350],
};

const Tile = ({c, px, style}) => h('span', {className: 'tile', style: {background: c.tile, ...style}},
  c.logo ? h('img', {src: c.logo, alt: '', width: px, height: px, style: {width: c.size, height: c.size}}) : c.title[0]);

const Hero = ({connectors}) => {
  const spots = Object.entries(HERO).filter(([id]) => connectors[id]);
  return h('section', {className: 'hero wrap'},
    h('div', {className: 'pitch'},
      h(Heading, {level: 1}, 'Connect your apps to Muse'),
      h(Text, {as: 'p', display: 'block', type: 'large', weight: 'normal', color: 'secondary'}, 'Pick an app and send its setup prompt. Muse builds the connection and checks that it works.'),
      h(Button, {label: 'Browse connectors', variant: 'primary', size: 'lg', href: '#connectors'})),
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
        h('div', {className: 'close'}, h(IconButton, {label: 'Close', variant: 'ghost', size: 'lg', icon: h(Icon, {icon: 'close'})})),
        h('div', {className: 'sheet-top'}, h('span', {className: 'tile'}),
          h('div', null, h(Heading, {level: 2, id: 'sheet-title', tabIndex: -1}), h(Text, {as: 'p', display: 'block', 'data-f': 'does'}))),
        h(MetadataList, {label: {position: 'top'}},
          h(MetadataListItem, {label: 'You’ll need'}, h('span', {'data-f': 'need'})),
          h(MetadataListItem, {label: 'Good to know'}, h('span', {'data-f': 'note'}))),
        h('section', {className: 'prompt', 'aria-labelledby': 'prompt-title'},
          h(Heading, {level: 3, id: 'prompt-title'}, 'Setup prompt'),
          h(Text, {as: 'p', display: 'block', color: 'secondary', className: 'swap'}, 'Swap the parts in <brackets> for your own details.'),
          h('div', {className: 'text', 'data-f': 'prompt', tabIndex: 0})),
        h('p', {className: 'source'}, h(Link, {href: '#', target: '_blank', rel: 'noopener', hasUnderline: true}, 'Check the source')),
        h('p', {className: 'fail', role: 'status', hidden: true}, 'Your browser blocked copying. Select the prompt above and copy it.'))),
    footer: h(LayoutFooter, {padding: 0},
      h('div', {className: 'actions'},
        h(Button, {label: 'Open in Muse', variant: 'primary', size: 'lg', href: '#', target: '_blank', rel: 'noopener', 'data-act': 'open'}),
        h(Button, {label: 'Copy prompt', size: 'lg', 'data-act': 'copy'}))),
  }));

const STEPS = [
  ['Pick a connector', 'See what it does and what you’ll need before you start.'],
  ['Send the prompt to Muse', 'Open it in Muse, or copy it and paste it in.'],
  ['Add your key in the secure form', 'Muse checks that it works. Never paste a key into a chat.'],
];

export const Page = ({connectors, themes, repo}) => h(React.Fragment, null,
  h('header', {className: 'top wrap'},
    h('a', {className: 'brand', href: './'}, 'Muse Custom Connectors'),
    h('nav', null, h('a', {href: '#how'}, 'How it works'), h('a', {href: repo}, 'GitHub'),
      h(Button, {label: 'Theme', icon: halfMoon, size: 'lg', popoverTarget: 'themes'}))),
  h(ThemeMenu, {themes}),
  h('main', null,
    h(Hero, {connectors}),
    h('section', {className: 'wrap', id: 'connectors', 'aria-labelledby': 'connectors-title'},
      h('div', {className: 'bar'},
        h(Heading, {level: 2, id: 'connectors-title'}, 'Connectors'),
        h('div', {className: 'search', hidden: true},
          h(TextInput, {label: 'Search connectors', isLabelHidden: true, type: 'search', startIcon: 'search', size: 'lg', placeholder: 'Search apps or photos…', autoComplete: 'off', value: '', onChange: noop}))),
      h(List, {className: 'list'}, Object.entries(connectors).map(([id, c]) =>
        h(ListItem, {key: id, href: `#${id}`, 'data-text': c.text, label: c.title, description: h('span', null, c.does), startContent: h(Tile, {c, px: 56})}))),
      h('p', {className: 'none', role: 'status', hidden: true}, 'Nothing matches that. Try an app name, or ',
        h(Link, {href: `${repo}/issues/new`, hasUnderline: true}, 'request it on GitHub'), '.')),
    h('section', {className: 'wrap how', id: 'how'},
      h(Heading, {level: 2}, 'How it works'),
      h('ol', null, STEPS.map(([title, text]) => h('li', {key: title}, h(Heading, {level: 3}, title), h(Text, {as: 'p', display: 'block', color: 'secondary'}, text)))))),
  h('footer', {className: 'wrap'}, h(Text, {as: 'p', display: 'block', color: 'secondary', type: 'supporting'},
    'Independent community project, not affiliated with Meta or the apps shown. Logos belong to their owners. Meta doesn’t review custom connectors, so check each one before you install it.')),
  h(Details));
