/**
 * Every user-facing string the site authors, gated through the yak-voice
 * acceptance round (W1 T8, 2026-07-24; bio/hero aligned 2026-12-19). Pages and
 * components consume from here so copy reruns touch one file. Exception: error
 * surfaces use `@crawfordyoung/ui` RouteErrorFallback's built-in default labels
 * — library copy stays the library's.
 */
export const copy = {
  nav: {
    brand: 'CarsickYak',
    primaryLabel: 'Primary navigation',
    links: [
      { href: '/', label: 'home' },
      { href: '/yak2peak', label: 'yak2peak' },
      { href: '/about', label: 'about' },
      { href: '/covers', label: 'covers' },
    ],
  },
  chrome: {
    skipToContent: 'Skip to content',
  },
  themeToggle: {
    label: 'toggle color theme',
  },
  hero: {
    headline: 'chief vibe officer',
    subline: 'Philosophy and games with friends.',
  },
  live: {
    liveLabel: 'live — come hang',
    // provisional — not yak-voice gated; user reviews at QA
    offlineLabel: 'offline on Twitch',
    // provisional — not yak-voice gated; user reviews at QA
    watchCta: 'watch now on Twitch',
    // provisional — not yak-voice gated; user reviews at QA
    latestDropLabel: 'latest upload',
  },
  // provisional — not yak-voice gated; user reviews at QA
  yak2peakTeaser: {
    doing: 'currently climbing',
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
      tagline: 'chief vibe officer',
      line: 'Philosophy and games with friends.',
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
    photos: [
      {
        src: '/photos/cy-photo-misty-forest.jpeg',
        alt: 'Mist drifting through a dense evergreen forest at first light',
      },
      {
        src: '/photos/cy-photo-tent-sunrise.jpeg',
        alt: 'A backpacking tent pitched on a ridge as the sun rises over the mountains',
      },
      {
        src: '/photos/cy-photo-storm-light.jpeg',
        alt: 'Golden storm light breaking over a dark mountain ridgeline',
      },
    ],
  },
  yak2peak: {
    intro: 'A challenge where I try to reach my peak rank in games I used to be good at.',
  },
  // provisional — not yak-voice gated; user reviews at QA
  yak2peakLadder: {
    pageTitle: 'yak2peak',
    doneHeading: 'done',
    doingHeading: 'currently climbing',
    queuedHeading: 'queued',
    goalPrefix: 'goal',
    empty: 'No climbs tracked yet.',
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
  /**
   * Draft — not yet yak-voice gated. Every `[OWNER: …]` is a question for the
   * owner to answer in place before merge; nothing personal here is invented.
   * `songs` is keyed by `coverSongId()` from `@/lib/cover-notes`: the video
   * title, lowercased, with its cover tag, hashtags and punctuation stripped.
   */
  coverNotes: {
    seriesHeading: 'about the series',
    series: [
      'Covers are the music side of CarsickYak. The channel started as gaming and grew into the rest of who I am, and music is part of that. [OWNER: why covers — what does playing someone else’s song give you that you don’t get anywhere else?]',
      'Folk streams on Twitch go out titled “folk songs and chill.” Streams run Monday and Wednesday 8:00–10:00PM EST, Saturday 2:00–5:00PM EST, and the occasional Tuesday or Friday (if I’m not outside touching grass). [OWNER: is there a set day for folk streams? are they running right now, or on a break?]',
      'Every card links to the full video on YouTube, and each title names the song and the artist it’s by. [OWNER: how does a song make the list — one you already love, a chat request, or whatever you’re learning that week?] [OWNER: is there a song or an artist you keep meaning to get to?]',
      'I play five instruments. [OWNER: which five, and which ones show up on these covers?] I also built my own tuner app. It started as me wanting a tuner off my phone and turned into a spot to keep all my music stuff. [OWNER: how did you learn to play — lessons, by ear, at camp, something else?]',
      'Paradise Falls is an original, not a cover. [OWNER: it’s in the covers playlist, so it shows here: keep it on this page, or move originals somewhere else?] The poem came first, written in summer 2024, my last summer at Camp Rockmont, about committing to the next stop in life without knowing what it is. Paradise Falls is also a real cliff-jumping spot in North Carolina. I’m terrified of heights and jumped anyway. The song came after.',
    ],
    songs: {
      'all-the-debts-i-owe-caamp':
        'All the Debts I Owe is by Caamp. [OWNER: why this song — what about it made you want to learn it?] [OWNER: how do you play it — which instrument, and any capo or tuning change from the record?]',
      'all-the-pretty-girls-kaleo':
        'All the Pretty Girls is by Kaleo, a band from Iceland. [OWNER: what made you pick this one?] [OWNER: did you keep the original key, or move it to fit your voice?]',
      'cleopatra-the-lumineers':
        'Cleopatra is the title track of The Lumineers’ 2016 album, Cleopatra. [OWNER: what does this song mean to you?] [OWNER: what, if anything, did you change from the record?]',
      'sleep-on-the-floor-the-lumineers':
        'Sleep on the Floor is on The Lumineers’ 2016 album Cleopatra. [OWNER: two Lumineers songs so far — what keeps pulling you back to them?] [OWNER: which part of this one do you most like playing?]',
    },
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
    // shown while the schedule is paused: in its place on /contact, and above the
    // ladder and cards on /yak2peak and home; no reason, no return date
    // provisional — not yak-voice gated; user reviews at QA
    schedulePaused: 'yak2peak and the folk streams are on pause.',
    socialsHeading: 'elsewhere',
  },
  notFound: {
    line: "Wrong turn. This page doesn't exist.",
    // provisional — not yak-voice gated; user reviews at QA
    homeLabel: 'back to home',
    // provisional — not yak-voice gated; user reviews at QA
    pageTitle: 'page not found',
  },
  /**
   * Legal boilerplate — deliberately NOT yak-voice gated. Source of truth is
   * `docs/web/adsense-approval/content/privacy-policy.md`; this is a
   * transcription of it, with the advertising statements hedged to "may" while
   * no ads run, and the required strings (`third-party vendor`,
   * `DoubleClick`, `Ads Settings`) are asserted by tests in every repo. A
   * future copy pass must not rewrite this into channel voice.
   */
  privacy: {
    pageTitle: 'Privacy Policy',
    effectiveDate: 'Effective December 22, 2026',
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
      intro: 'This site may show ads served by Google.',
      vendorLead: 'Google is a',
      vendorEmphasis: 'third-party vendor',
      vendorTail: 'and may use cookies to serve ads on this site.',
      doubleclickLead: 'Google’s use of advertising cookies — including the',
      doubleclickEmphasis: 'DoubleClick',
      doubleclickTail:
        'cookie — may enable it and its partners to serve ads to you based on your visit to this site and other sites on the internet.',
      optOutLead: 'You may opt out of personalized advertising by visiting',
      optOutLinkLabel: 'Ads Settings',
      aboutAdsLead:
        'If you prefer not to use Google’s opt-out, many third-party vendors’ cookies can be disabled at',
      aboutAdsLinkLabel: 'www.aboutads.info',
      policiesLead: 'Any use of cookies by third-party vendors on this site is governed by',
      policiesLinkLabel: 'Google’s advertising policies',
    },
    cookies: {
      heading: 'Cookies',
      intro: 'A cookie is a small file a site stores in your browser.',
      adLabel: 'Advertising cookies',
      adBody: 'may be set by Google as described above.',
      themeLabel: 'Preference storage.',
      themeBody:
        'Your light/dark theme choice is stored locally in your browser. It never leaves your device and is not a tracking cookie.',
      blocking:
        'You can block or delete cookies through your browser settings. Blocking advertising cookies does not prevent you from using the site; any ads you see will simply be less relevant.',
    },
    gdpr: {
      heading: 'Your rights (GDPR)',
      body: 'If you are in the European Economic Area or the United Kingdom, you have the right to access, correct, or erase personal data held about you, to object to or restrict its processing, and to data portability. Because this site holds no account or contact database, in practice this concerns server logs and any advertising cookies.',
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
    home: 'CarsickYak — chief vibe officer. Philosophy and games with friends.',
    yak2peak:
      'yak2peak — a challenge where I try to reach my peak rank in games I used to be good at. The full ladder: done, doing, next.',
    about: 'chief vibe officer. Philosophy and games with friends.',
    contact: 'How to reach CarsickYak: email and social links.',
    covers: 'Folk covers by CarsickYak, each linking to the full video on YouTube.',
    privacy:
      'What carsickyak.crawfordyoung.dev collects, how advertising cookies may be used, and how to opt out.',
  },
} as const
