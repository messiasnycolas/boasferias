import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CONTACT_EMAIL } from './page-meta';

/**
 * What the plane's banner says and where it leads. Until a sponsor buys the space it sells
 * itself. A sponsor's web link sets rel to 'sponsored'. The banner fits about 18 capitals.
 */
export const SKY_AD: { text: string; label: string; href: string; rel: string | null } = {
  text: 'SUA EMPRESA AQUI',
  label: 'Sua empresa aqui: anuncie no Boas Férias por e-mail',
  href: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Anúncio no Boas Férias')}`,
  rel: null,
};

/**
 * A biplane towing a banner across the sky. Each time the home page opens it flies in once (under
 * 5 s, so it needs no pause button), then stays still; with reduced motion it is already in place.
 */
@Component({
  selector: 'app-sky-ad',
  template: `
    <a [href]="ad.href" [attr.rel]="ad.rel" [attr.aria-label]="ad.label">
      <svg viewBox="0 0 560 112" aria-hidden="true">
        <path d="M208 58L262 31M208 58L262 57M208 58L262 83" stroke="#4f4636" stroke-width="1.2" />
        <path d="M263 30Q330 24 400 30T548 28L552 82Q480 90 404 84T263 84Z" fill="#fffaf0" />
        <path d="M330 27Q335 56 329 86M470 27Q476 56 468 86" stroke="#dcc597" stroke-width="1.5" />
        <rect x="259" y="27" width="5" height="60" rx="2.5" fill="#65462f" />
        <text x="406" y="64" text-anchor="middle">{{ ad.text }}</text>
        <ellipse cx="17" cy="58" rx="3.5" ry="36" fill="#fffaf0" opacity=".5" />
        <path d="M58 74L54 98M78 74L58 98" stroke="#3a3f45" stroke-width="3.5" />
        <circle cx="55" cy="99" r="12" fill="#23272c" />
        <circle cx="55" cy="99" r="4" fill="#c9ced4" />
        <path d="M168 48L178 22Q186 16 194 22L198 51Z" fill="#d2473a" />
        <path d="M187 19L191 50" stroke="#a8322a" stroke-width="1.5" />
        <path d="M46 41Q100 37 140 44L197 50L198 62L140 70Q100 77 46 75Z" fill="#d2473a" />
        <path d="M46 65Q100 67 140 64L198 60L198 62L140 70Q100 77 46 75Z" fill="#a8322a" />
        <path d="M48 58Q120 58 197 55" stroke="#fffaf0" stroke-width="2.5" />
        <path d="M24 43Q19 58 24 73L46 75L46 41Z" fill="#3a3f45" />
        <path d="M11 58Q13 50 24 50L24 66Q13 66 11 58Z" fill="#c9ced4" />
        <path d="M170 56L208 55Q214 58 208 61L170 61Z" fill="#a8322a" />
        <path d="M192 62L198 70" stroke="#3a3f45" stroke-width="2.5" />
        <path d="M112 42Q126 35 140 44Z" fill="#23272c" />
        <path d="M133 37Q145 30 156 33Q149 36 158 40Q146 41 134 40Z" fill="#fffaf0" />
        <circle cx="127" cy="34" r="7" fill="#65462f" />
        <rect
          x="119"
          y="31"
          width="7"
          height="5"
          rx="2"
          fill="#9fd3e8"
          stroke="#23272c"
          stroke-width=".8"
        />
        <path
          d="M109 42L113 30L118 41Z"
          fill="#e3f4fc"
          opacity=".85"
          stroke="#3a3f45"
          stroke-width=".8"
        />
        <path d="M50 76L122 76Q130 77 128 83L48 83Q44 80 50 76Z" fill="#a8322a" />
        <path
          d="M80 41L84 27M98 40L96 27M62 27L60 76M114 27L112 76"
          stroke="#3a3f45"
          stroke-width="3"
        />
        <path d="M62 27L112 76M114 27L60 76" stroke="#3a3f45" stroke-width=".9" opacity=".55" />
        <path d="M54 18L126 18Q134 19 132 27L52 27Q46 23 54 18Z" fill="#d2473a" />
        <path d="M52 27L132 27" stroke="#a8322a" stroke-width="2.5" />
      </svg>
    </a>
  `,
  styles: `
    :host {
      display: block;
    }
    a {
      display: block;
      /* The narrowest the header column gets on desktop (before the plans show): the plane keeps
         its size when the column widens, so the reveal only slides it, never stretches it. */
      width: min(100%, 380px);
      border-radius: 8px;
    }
    a:focus-visible {
      outline: 3px solid var(--ink);
      outline-offset: 2px;
    }
    svg {
      display: block;
      width: 100%;
      height: auto;
      fill: none;
      stroke-linecap: round;
    }
    text {
      fill: var(--sea);
      font-size: 22px;
      font-weight: 800;
      letter-spacing: 0.5px;
    }
    @media (prefers-reduced-motion: no-preference) {
      a {
        /* No fill mode: the plane ends where it rests anyway, and a held animation never ends. */
        animation: fly-in 3.6s cubic-bezier(0.2, 0.65, 0.3, 1);
      }
    }
    @keyframes fly-in {
      from {
        transform: translateX(100vw);
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SkyAd {
  protected readonly ad = SKY_AD;
}
