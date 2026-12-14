/**
 * Every user-facing string the site authors, gated through the yak-voice
 * acceptance round (W1 T8, 2026-07-24). Pages and components consume
 * from here so copy reruns touch one file. Exception: error surfaces use
 * `@crawfordyoung/ui` RouteErrorFallback's built-in default labels — library
 * copy stays the library's.
 */
export const copy = {
  hero: {
    headline: 'A community built on self growth.',
    subline: 'music, poems, philosophy, fitness, building apps and games — and yes, still gaming.',
  },
  /**
   * Home intro (AdSense content wave, 2026-12-03) — drafted for the owner to
   * edit, not yet yak-voice gated. Facts trace to docs `carsickyak/copy/`
   * (youtube, panels, stream-titles), `src/data/ranks.json` and approved copy
   * above; `[OWNER: …]` marks a fact only the owner can supply. Each `*Label`
   * is an in-text link rendered at the start of the sentence that follows it.
   */
  homeIntro: {
    heading: 'what happens here',
    origin:
      'CarsickYak started as gaming. The music, poems, philosophy, fitness and building came after, and the gaming stayed. The approach is the same for all of it: show up and let it play out. [OWNER: why self growth — what it means here, and how the channel got from gaming to all of this]',
    twitchLabel: 'Twitch',
    stream:
      "is where the live part happens. Streams there have been yak2peak ranked climbs, folk songs and chill, and variety nights; yak2peak and the folk streams are both paused. The live badge on this page shows whether I'm on right now. [OWNER: what a typical stream looks like, start to finish] Chat has one rule: no bringing negative value — bringing others down, spamming. [OWNER: community rituals worth naming — recurring bits, channel point rewards, chat traditions]",
    sitePointer: 'The rest of the site goes further into each part.',
    yak2peakLabel: 'yak2peak',
    yak2peak:
      'is a challenge to reach my peak rank in games I used to be good at — new accounts, old games, one ladder at a time. The page keeps the full ladder: every game, its goal, and where each climb ended up.',
    coversLabel: 'covers',
    covers: 'is folk songs and chill: folk covers, each one linking out to YouTube.',
    aboutLabel: 'about',
    about:
      'is the person behind CarsickYak — the ranked grinder, plus the guitar, poems and camping in the rain that happen off the sticks.',
    elsewhere:
      'Videos land on YouTube, and the newest ones show up on this page. CarsickYak is also on TikTok, Instagram, Threads and X; the links sit at the bottom of every page.',
  },
  live: {
    liveLabel: 'live — come hang',
    // provisional — not yak-voice gated; user reviews at QA
    offlineLabel: 'offline',
    // provisional — not yak-voice gated; user reviews at QA
    watchCta: 'watch now on Twitch',
  },
  // provisional — not yak-voice gated; user reviews at QA
  yak2peakTeaser: {
    latestDone: 'latest peak',
    queued: 'queued',
    goalPrefix: 'goal:',
  },
  sections: {
    latestVideos: 'latest videos',
    yak2peakTeaser: 'yak2peak — the climb so far',
    socials: 'everywhere else',
  },
  about: {
    // provisional — not yak-voice gated; user reviews at QA
    pageTitle: 'about',
    bio: {
      name: 'CarsickYak',
      tagline: 'Gamer, Coder, Philosopher, Writer, Outdoorsman, Musician, Athlete, Nerd',
      line: 'Ranked grinder, but not taking it too seriously.',
    },
    quote: {
      text: 'In the midst of winter I found there was within me an invincible summer.',
      attribution: 'Albert Camus',
    },
    philosophy: 'Show up and let it play out.',
    ranked: {
      heading: 'ranked grinder',
      body: 'Reaching my peak in all the games I used to play. New accounts, old games, one ladder at a time.',
    },
    folk: {
      heading: 'outside',
      body: 'Guitar, poems, camping in the rain. The part of the channel that happens off the sticks.',
    },
  },
  yak2peak: {
    intro: 'A challenge where I try to reach my peak rank in games I used to be good at.',
  },
  // provisional — not yak-voice gated; user reviews at QA
  yak2peakLadder: {
    pageTitle: 'yak2peak',
    doneHeading: 'done',
    doingHeading: 'doing',
    queuedHeading: 'queued',
    goalPrefix: 'goal',
  },
  covers: {
    intro: 'folk songs and chill.',
    // provisional — not yak-voice gated; user reviews at QA
    pageTitle: 'covers',
    // provisional — not yak-voice gated; user reviews at QA. Facts: meta.covers
    // and the tiles linking out to YouTube (cover-grid.tsx).
    standing:
      'Folk covers. Each one opens the full video on YouTube, where the rest of the channel lives too.',
    // provisional — not yak-voice gated; user reviews at QA. The feed loaded
    // and has no covers; never promises future content.
    empty: 'No covers to show.',
    // provisional — not yak-voice gated; user reviews at QA. The feed fetch
    // failed; says nothing about when covers or streams return.
    loadFailed: "Couldn't load the covers right now.",
    // provisional — not yak-voice gated; user reviews at QA
    emptyCta: 'watch the channel on YouTube',
  },
  footer: {
    attribution: 'made by Crawford Young',
    // not yak-voice gated — a legal-page label, kept plain on purpose
    privacyLabel: 'privacy',
    contactLabel: 'contact',
  },
  contact: {
    pageTitle: 'contact',
    emailLabel: 'email',
    emailLead: 'questions about the site or the channel:',
    privacyLead: 'for privacy requests, see the',
    privacyLinkLabel: 'privacy policy',
    scheduleHeading: 'stream schedule',
    scheduleIntro: 'live on twitch:',
    // the times themselves live in `@/lib/stream-schedule` (one source, #70)
    // provisional — not yak-voice gated; user reviews at QA
    scheduleOccasionalPrefix: 'Occasional',
    // shown instead of the schedule while it is paused; no reason, no return date
    // provisional — not yak-voice gated; user reviews at QA
    schedulePaused: 'yak2peak and the folk streams are on pause.',
    socialsHeading: 'elsewhere',
  },
  notFound: {
    line: "Wrong turn. This page doesn't exist.",
    // provisional — not yak-voice gated; user reviews at QA
    homeLabel: 'back to home',
  },
  /**
   * Legal boilerplate — deliberately NOT yak-voice gated. Source of truth is
   * `docs/web/adsense-approval/content/privacy-policy.md`; this is a
   * transcription of it, and the required strings (`third-party vendor`,
   * `DoubleClick`, `Ads Settings`) are asserted by tests in every repo. A
   * future copy pass must not rewrite this into channel voice.
   */
  privacy: {
    pageTitle: 'Privacy Policy',
    effectiveDate: 'Effective July 28, 2026',
    covers: {
      heading: 'What this policy covers',
      body: 'This policy applies to carsickyak.crawfordyoung.dev, operated by Crawford Young. It explains what information the site collects, why, and what you can do about it.',
      offsite:
        "It does not cover sites this one links to. Once you follow a link off carsickyak.crawfordyoung.dev, that site's own policy applies.",
    },
    collected: {
      heading: 'Information collected',
      intro: 'This site collects very little.',
      logsLabel: 'Server logs.',
      logsBody:
        'The hosting provider (Vercel) records standard request data — IP address, user agent, requested path, timestamp — for security and reliability. These logs are retained by Vercel under their own policy and are not used to build a profile of you.',
      analyticsLabel: 'Analytics.',
      analyticsBody:
        'Aggregate page-view counts via Vercel Analytics and Vercel Speed Insights. These measure traffic and page performance in aggregate. They do not use cookies and do not track you across other sites.',
      thumbnailsLabel: 'YouTube thumbnails.',
      thumbnailsBody:
        'Video thumbnails on the home and covers pages are loaded directly from YouTube’s image servers, so your browser makes a request to Google when those pages render. No video is embedded and nothing plays in place — the tiles link out to YouTube, where',
      thumbnailsLinkLabel: 'Google’s privacy policy',
      thumbnailsBodyEnd: 'applies.',
    },
    advertising: {
      heading: 'Advertising',
      intro: 'This site displays advertising served by Google.',
      vendorLead: 'Google is a',
      vendorEmphasis: 'third-party vendor',
      vendorTail: 'and uses cookies to serve ads on this site.',
      doubleclickLead: 'Google’s use of advertising cookies — including the',
      doubleclickEmphasis: 'DoubleClick',
      doubleclickTail:
        'cookie — enables it and its partners to serve ads to you based on your visit to this site and other sites on the internet.',
      optOutLead: 'You may opt out of personalized advertising by visiting',
      optOutLinkLabel: 'Ads Settings',
      aboutAdsLead:
        'If you prefer not to use Google’s opt-out, many third-party vendors’ cookies can be disabled at',
      aboutAdsLinkLabel: 'www.aboutads.info',
      policiesLead: 'Third-party vendors’ use of cookies on this site is governed by',
      policiesLinkLabel: 'Google’s advertising policies',
    },
    cookies: {
      heading: 'Cookies',
      intro: 'A cookie is a small file a site stores in your browser.',
      adLabel: 'Advertising cookies',
      adBody: 'are set by Google as described above.',
      themeLabel: 'Preference storage.',
      themeBody:
        'Your light/dark theme choice is stored locally in your browser. It never leaves your device and is not a tracking cookie.',
      blocking:
        'You can block or delete cookies through your browser settings. Blocking advertising cookies does not prevent you from using the site; you will simply see less relevant ads.',
    },
    gdpr: {
      heading: 'Your rights (GDPR)',
      body: 'If you are in the European Economic Area or the United Kingdom, you have the right to access, correct, or erase personal data held about you, to object to or restrict its processing, and to data portability. Because this site holds no account or contact database, in practice this concerns server logs and advertising cookies.',
      exerciseLead: 'To exercise any of these rights, email',
      exerciseTail: 'You also have the right to complain to your local data protection authority.',
    },
    ccpa: {
      heading: 'Your rights (CCPA)',
      body: 'If you are a California resident, you have the right to know what personal information is collected and to request its deletion.',
      notSold: 'Personal information is not sold, and never has been.',
      requestLead: 'To make a request, email',
    },
    contact: {
      heading: 'Contact',
      lead: 'Questions about this policy:',
    },
    changes: {
      heading: 'Changes to this policy',
      body: 'This policy may be updated as the site changes. The effective date at the top reflects the most recent revision. Material changes will be noted on this page rather than announced separately.',
    },
  },
  meta: {
    home: 'CarsickYak — gaming, folk covers, and self growth.',
    yak2peak:
      'yak2peak — a challenge where I try to reach my peak rank in games I used to be good at. The full ladder: done, doing, next.',
    about:
      'Gamer, Coder, Philosopher, Writer, Outdoorsman, Musician, Athlete, Nerd. The person behind CarsickYak.',
    contact: 'How to reach CarsickYak: email and social links.',
    covers: 'Folk covers by CarsickYak, each linking to the full video on YouTube.',
    privacy:
      'What carsickyak.crawfordyoung.dev collects, how advertising cookies are used, and how to opt out.',
  },
} as const
