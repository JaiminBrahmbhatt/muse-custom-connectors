// The site's own look as an Astryx theme. Pairs are [light, dark].
import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

export const museTheme = defineTheme({
  name: 'muse',
  extends: neutralTheme,
  tokens: {
    '--color-background-body': ['#ffffff', '#0b1030'],
    '--color-background-surface': ['#ffffff', '#131a42'],
    '--color-background-card': ['#ffffff', '#131a42'],
    '--color-background-popover': ['#ffffff', '#131a42'],
    '--color-background-muted': ['#eef2fc', '#1c2555'],
    '--color-accent': ['#0c1440', '#e6ebff'],
    '--color-overlay': ['#0c144080', '#000000a6'],
    '--color-neutral': ['#0c144012', '#ffffff1a'],
    '--color-on-accent': ['#ffffff', '#0c1440'],
    '--color-text-primary': ['#0c1440', '#eef1ff'],
    '--color-text-secondary': ['#4a5175', '#b1b9de'],
    '--color-text-accent': ['#1f52e0', '#a3baff'],
    '--color-icon-primary': ['#0c1440', '#eef1ff'],
    '--color-icon-secondary': ['#4a5175', '#b1b9de'],
    '--color-border': ['#dfe4f3', '#2b356b'],
    '--color-border-emphasized': ['#b7c0dc', '#4d5a99'],
    '--color-border-control': ['#8e98bb', '#7683bd'],
    '--radius-element': '0.75rem',
    '--radius-container': '1.5rem',
  },
});
