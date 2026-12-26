import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LocalizePipe } from '../../shared/localize.pipe';
import { NgFor, NgIf } from '@angular/common';
import { I18nService } from '../../core/i18n.service';
import { SeoService } from '../../core/seo.service';
import { landingContent, landingRelated, type LandingContent } from '../../core/seo-landing.content';
import { isLandingSlug, landingLabel, LandingSlug } from '../../core/seo-landing.slugs';
import { hasLandingMeta, metaDescriptionFromLead, titleFromH1 } from '../../core/seo-landing.meta';
import { landingSerpCopy } from '../../core/seo-landing.serp';
import { environment } from '../../../environments/environment';
import { deepGuideCached } from '../../core/seo-landing.deep';
import type { LandingShot } from '../../core/seo-landing.content';
import { appStoreUrl, macAppStoreUrl, playStoreUrl } from '../../core/app-store-url';
import { guideBlogSlugs } from '../../core/blog-guide-links';
import { blogPosts, type BlogPostView } from '../../core/blog.content';

@Component({
  selector: 'app-seo-landing',
  standalone: true,
  imports: [LocalizePipe, NgFor, NgIf, RouterLink],
  templateUrl: './seo-landing.component.html',
  styleUrls: ['./seo-landing.component.css'],
})
export class SeoLandingComponent implements OnInit {
  readonly iosAppStoreUrl = environment.iosAppStoreUrl;

  /** Mac guides send people to the Mac tab of the same App Store listing. */
  get isMacGuide(): boolean {
    return !!this.slug && /(^|-)mac$/.test(this.slug);
  }

  appStoreHref(): string {
    return this.isMacGuide ? macAppStoreUrl(this.slug ?? undefined) : appStoreUrl(this.slug ?? undefined);
  }

  playStoreHref(): string {
    return playStoreUrl(this.slug ?? undefined);
  }
  content: LandingContent | null = null;
  slug: LandingSlug | null = null;

  /** Guides about leaks point at the live test on /ip-check. */
  get linksIpCheck(): boolean {
    return this.slug === 'what-is-dns-leak' || this.slug === 'webrtc-leak-test' || this.slug === 'ipv6-leak-test';
  }
  related: LandingSlug[] = [];
  posts: BlogPostView[] = [];

  constructor(
    private route: ActivatedRoute,
    public i18n: I18nService,
    private seo: SeoService,
  ) {}

  ngOnInit(): void {
    const path = this.route.snapshot.routeConfig?.path ?? '';
    const slug = isLandingSlug(path) ? path : null;
    this.slug = slug;
    if (!slug) return;
    this.related = landingRelated(slug);
    this.applyContent(slug);
    this.i18n.lang$.subscribe(() => this.applyContent(slug));
  }

  relatedLabel(relatedSlug: LandingSlug | null): string {
    if (!relatedSlug) return '';
    return landingLabel(relatedSlug, this.i18n.current);
  }

  relatedLead(relatedSlug: LandingSlug): string {
    return this.contentFor(relatedSlug).lead;
  }

  shotSrc(shot: LandingShot): string {
    return `assets/screenshots/guide/${shot}-320.webp`;
  }

  shotSrcset(shot: LandingShot): string {
    return `assets/screenshots/guide/${shot}-320.webp 320w, assets/screenshots/guide/${shot}-640.webp 640w`;
  }

  private contentFor(slug: LandingSlug) {
    return deepGuideCached(this.i18n.current, slug) ?? landingContent(slug, this.i18n.current);
  }

  /** Screenshot next to the guide title, picked by topic words in the slug. */
  private static readonly HERO_RULES: Array<[RegExp, string]> = [
    [/chrome|extension/, 'ext-connected'],
    [/mac/, 'mac-connected'],
    [/multi-hop/, 'ios-multihop'],
    [/tor-/, 'ios-tor'],
    [/split/, 'ios-split'],
    [/kill-switch|local-network/, 'ios-settings'],
    [/dns/, 'ios-dns'],
    [/(^|-)ip(-|$)|leak|webrtc|ipv6/, 'ios-ipcheck'],
    [/setup|how-to|beginners|what-is-a-vpn|do-i-need/, 'ios-disconnected'],
    [/speed|slow|battery/, 'ios-speed'],
    [/profile|wifi|airport|hotel|captive|travel|remote|students/, 'ios-profiles'],
    [/auto-connect|shortcut|widget/, 'ios-autoconnect'],
    [/wireguard|ikev2|hysteria|vless|amnezia|protocol|smart-connect/, 'ios-protocol'],
    [/gaming|banking|servers|best|premium|limit|free/, 'ios-servers'],
  ];

  get heroShot(): { src: string; srcset: string | null; kind: 'phone' | 'mac' | 'ext' } {
    const slug = String(this.slug || '');
    const hit = SeoLandingComponent.HERO_RULES.find(([re]) => re.test(slug));
    const img = hit ? hit[1] : 'ios-connected';
    const dir = 'assets/screenshots/v2/';
    if (img.startsWith('mac')) {
      return { src: `${dir}${img}-800.webp`, srcset: `${dir}${img}-800.webp 800w, ${dir}${img}.webp 1600w`, kind: 'mac' };
    }
    if (img.startsWith('ext')) return { src: `${dir}${img}.webp`, srcset: null, kind: 'ext' };
    return { src: `${dir}${img}-400.webp`, srcset: `${dir}${img}-400.webp 400w, ${dir}${img}-560.webp 560w, ${dir}${img}.webp 760w`, kind: 'phone' };
  }

  readLabel(minutes: number): string {
    return this.i18n.t('BLOG_READ_TIME').replace('{n}', String(minutes));
  }

  private applyContent(slug: LandingSlug): void {
    const lang = this.i18n.current;
    this.content = this.contentFor(slug);
    const linked = guideBlogSlugs(slug);
    this.posts = blogPosts(lang)
      .filter((p) => linked.includes(p.slug))
      .slice(0, 2);
    this.seo.setPageOverride(`/${slug}`, lang, {
      faq: this.content.faq,
      ...(hasLandingMeta(slug, lang)
        ? {}
        : {
            title: titleFromH1(this.content.h1, landingLabel(slug, lang)),
            description: metaDescriptionFromLead(this.content.lead, lang),
            ...landingSerpCopy(slug, lang),
          }),
    });
    this.seo.updateForRoute(`/${slug}`, lang);
  }
}
