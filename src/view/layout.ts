import { h, type VNode } from 'snabbdom';

import { type Me } from '../auth';
import { type Ctrl } from '../ctrl';
import { type MaybeVNodes } from '../interfaces';
import { href } from '../routing';

import '../../scss/_navbar.scss';

export default function layout(ctrl: Ctrl, body: MaybeVNodes): VNode {
  const fullBleed =
    ctrl.page === 'game' || ctrl.page === 'tv' || ctrl.page === 'puzzle' || ctrl.page === 'spectate';

  return h('body', [
    renderNavBar(ctrl, fullBleed),
    h(
      `div.app-shell__content.app-shell__content--${ctrl.page}`,
      { class: { 'app-shell__content--aside-open': ctrl.asideOpen } },
      fullBleed ? body : [h('div.container', body)],
    ),
  ]);
}

const renderNavBar = (ctrl: Ctrl, hasAside: boolean) =>
  h('header.navbar.navbar-expand-md.navbar-dark.bg-dark', [
    h('div.container', [
      h(
        'a.navbar-brand',
        {
          attrs: href('/'),
        },
        '(li)chess3D',
      ),
      hasAside
        ? h(
            'button.btn.btn-sm.btn-outline-light.d-md-none.ms-auto.me-2',
            {
              class: { active: ctrl.asideOpen },
              attrs: { type: 'button', 'aria-expanded': ctrl.asideOpen, 'aria-label': 'Toggle game panel' },
              on: { click: ctrl.toggleAside },
            },
            '⚙',
          )
        : undefined,
      h(
        'button.navbar-toggler',
        {
          attrs: {
            type: 'button',
            'data-bs-toggle': 'collapse',
            'data-bs-target': '#navbarSupportedContent',
            'aria-controls': 'navbarSupportedContent',
            'aria-expanded': false,
            'aria-label': 'Toggle navigation',
          },
        },
        h('span.navbar-toggler-icon'),
      ),
      h('div#navbarSupportedContent.collapse.navbar-collapse', [
        h('ul.navbar-nav.me-auto.mb-lg-0"', [
          h(
            'li.nav-item',
            h(
              'a.nav-link',
              {
                class: { active: ctrl.page === 'tv' },
                attrs: href('/tv'),
              },
              'Watch TV',
            ),
          ),
        ]),
        h('ul.navbar-nav', [ctrl.auth.me ? userNav(ctrl.auth.me) : anonNav()]),
      ]),
    ]),
  ]);

const userNav = (me: Me) =>
  h('li.nav-item.dropdown', [
    h(
      'a#navbarDropdown.nav-link.dropdown-toggle',
      {
        attrs: {
          href: '#',
          role: 'button',
          'data-bs-toggle': 'dropdown',
          'aria-expanded': false,
        },
      },
      me.username,
    ),
    h(
      'ul.dropdown-menu',
      {
        attrs: {
          'aria-labelledby': 'navbarDropdown',
        },
      },
      [
        h(
          'li',
          h(
            'a.dropdown-item',
            {
              attrs: href('/logout'),
            },
            'Log out',
          ),
        ),
      ],
    ),
  ]);

const anonNav = () =>
  h(
    'li.nav-item',
    h(
      'a.btn.btn-primary.text-nowrap',
      {
        attrs: href('/login'),
      },
      'Login with Lichess',
    ),
  );
