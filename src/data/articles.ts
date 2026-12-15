import { Article } from '../types/editorial';

export const ARTICLES: Article[] = [
  {
    id: 'theatrical-window-rebound-2026',
    slug: 'theatrical-window-rebound-late-2026',
    category: 'Streaming',
    title: 'The Theatrical Window Rebound: Why Event Cinema Is Outperforming Day-and-Date Streaming',
    deck: 'Major studios are quietly restoring 60-to-90-day exclusive cinema runs after box-office data showed theatrical prestige drives far stronger SVOD retention than simultaneous digital premieres.',
    author: 'Claire Vance',
    authorRole: 'Senior Film & Streaming Editor',
    publishedAt: 'December 14, 2026',
    readTimeMinutes: 7,
    tier: 'lead',
    imageUrl: '/src/assets/images/hero_cinema_streaming_1797323452966.jpg',
    imageCaption: 'Fig. 1 — Pre-screening audience gathering inside an independent architectural cinema ahead of a winter prestige premiere.',
    imageAlt: 'Grand contemporary cinema auditorium with warm brass sconces and velvet seating before a premiere',
    pullQuote: 'A film that earns cultural conversation in theaters arrives on a streaming home screen as an event rather than another thumbnail in an endless carousel.',
    marginNote: {
      title: 'Holdback Economics',
      body: 'Titles held exclusively in theaters for at least 60 days recorded a 38% higher first-week completion rate once added to subscription libraries.'
    },
    dataTable: {
      caption: '2026 Window Comparison (Studio Averages)',
      rows: [
        { label: '75-Day Exclusive Cinema', value: '$142M', delta: '+34% SVOD lift' },
        { label: '30-Day Compressed Window', value: '$78M', delta: '+11% SVOD lift' },
        { label: 'Day-and-Date Streaming', value: '$19M', delta: '-6% churn impact' }
      ]
    },
    sections: [
      {
        paragraphs: [
          'For nearly five years, Hollywood executives treated the theatrical release window as an expendable marketing expense on the road to subscriber growth. Every major studio experimented with compressed 17-day turnarounds or simultaneous streaming drops designed to spike quarterly sign-ups.',
          'By the final quarter of 2026, the financial post-mortems have delivered a remarkably unambiguous verdict. Across forty-two wide studio releases tracked by independent exhibitor coalitions, films given an uninterrupted theatrical run of sixty days or longer generated both stronger ancillary transactional revenue and substantially lower subscriber churn when they eventually landed on subscription platforms.'
        ]
      },
      {
        heading: 'Why Scarcity Restores Perceived Value',
        paragraphs: [
          'Audience research conducted across North America and Western Europe reveals a behavioral shift that algorithmic recommendation engines struggled to quantify. When a $120 million production debuts directly inside a living room queue alongside twenty catalog titles, viewers sample the first twelve minutes with divided attention and frequently abandon it before the second act.',
          'By contrast, theatrical scarcity creates social gravity. Word-of-mouth reviews, sold-out weekend screenings, and critical discourse turn the eventual streaming arrival into a second launch window—often outperforming original straight-to-streaming films budgeted at similar levels.'
        ]
      },
      {
        heading: 'Exhibitors Bet on Acoustics and Sightlines',
        paragraphs: [
          'Independent and regional cinema chains have leaned into this momentum by replacing aging multiplex projectors with laser-calibrated optics and acoustic isolation. Rather than competing with living room convenience on volume, theaters are selling communal scale—a strategy that has kept evening occupancy rates above 74% across flagship urban screens this winter.'
        ]
      }
    ]
  },
  {
    id: 'champions-league-tactical-rotations',
    slug: 'champions-league-high-press-rotations',
    category: 'Sports',
    title: 'Champions League Tactical Shift: How Five-Substitution Rotations Reshaped Midfield Depth',
    deck: 'European contenders are abandoning rigid starting elevens in favor of synchronized 60th-minute pressing units built to break low blocks late in knockout ties.',
    author: 'Marcus Sterling',
    authorRole: 'Chief Football Correspondent',
    publishedAt: 'December 14, 2026',
    readTimeMinutes: 6,
    tier: 'feature',
    imageUrl: '/src/assets/images/feature_sports_stadium_1797323451659.jpg',
    imageCaption: 'Fig. 2 — Evening floodlights over a European club ground ahead of the final winter matchday fixtures.',
    imageAlt: 'Illuminated European football stadium pitch at twilight under crisp stadium floodlights',
    pullQuote: 'Modern knockout ties are no longer won by the best eleven players on a teamsheet; they are decided by the tempo of players twelve through sixteen.',
    marginNote: {
      title: 'Matchday 6 Telemetry',
      body: 'High-intensity sprint volume between minutes 70 and 90 rose 22% across top-eight clubs compared to the 2023 group campaign.'
    },
    dataTable: {
      caption: 'Late-Match Pressing Output (Min 65–90)',
      rows: [
        { label: 'PPDA (Passes Allowed)', value: '6.8', delta: '-1.9 vs. first half' },
        { label: 'Final-Third Recoveries', value: '8.4 / 90', delta: '+28% YoY' },
        { label: 'Goals After 75th Min', value: '34.2%', delta: 'Highest since 2018' }
      ]
    },
    sections: [
      {
        paragraphs: [
          'Across Europe this autumn, the sharpest tactical divide has not been between three-back and four-back formations, nor between zonal and man-to-man corner setups. Instead, managers at the continent’s top clubs have quietly engineered their squads around a sixty-minute sprint horizon.',
          'With expanded league-phase fixtures adding physical load to domestic calendars, coaching staffs now treat the 62nd minute as a scheduled tactical restart. Rather than making reactive substitutions to protect a lead or chase an equalizer, clubs are swapping out entire pressing triangles—one inverted winger, one box-to-box eight, and one overlapping fullback—simultaneously.'
        ]
      },
      {
        heading: 'The Death of the Tired Low Block',
        paragraphs: [
          'Historically, disciplined underdog defenses could absorb pressure for an hour and rely on natural fatigue to slow the favorite’s circulation. Fresh legs arriving in coordinated pairs have dismantled that calculus. Passing tempo now accelerates in the final twenty-five minutes, forcing tiring center-backs into rushed clearances and narrow penalty-box fouls.'
        ]
      }
    ]
  },
  {
    id: 'handheld-console-silicon-efficiency',
    slug: 'next-gen-handheld-silicon-60fps-efficiency',
    category: 'Gaming',
    title: 'Custom Handheld Silicon Crosses the 60fps Portable Threshold Under 15 Watts',
    deck: 'A new wave of compact 4nm APUs paired with hardware frame pacing is letting portable PCs and dedicated consoles run demanding 2026 releases without jet-engine fan curves.',
    author: 'Devon Takahashi',
    authorRole: 'Hardware & PC Gaming Editor',
    publishedAt: 'December 13, 2026',
    readTimeMinutes: 8,
    tier: 'feature',
    imageUrl: '/src/assets/images/feature_gaming_handheld_1797323453018.jpg',
    imageCaption: 'Fig. 3 — Studio benchmark setup testing portable power draw and frame-time stability at 12-watt TDP.',
    imageAlt: 'Matte-graphite portable gaming handheld console beside studio headphones on a walnut desk',
    pullQuote: 'Battery life and acoustic calm have finally overtaken raw peak teraflops as the defining engineering battleground in portable gaming.',
    marginNote: {
      title: 'Thermal Benchmark',
      body: 'At a locked 12W profile, newest low-power nodes deliver 41% better performance-per-watt than 2023 handheld chips.'
    },
    dataTable: {
      caption: '12W Portable Frame-Time Profile',
      rows: [
        { label: 'Average Frame Rate', value: '62.4 fps', delta: '900p Upscaled' },
        { label: '99th Percentile Low', value: '54.1 fps', delta: '18.4ms max' },
        { label: 'Continuous Playtime', value: '3h 48m', delta: '55Wh cell' }
      ]
    },
    sections: [
      {
        paragraphs: [
          'When modern handheld gaming PCs first surged into the mainstream three years ago, buyers quickly learned a familiar compromise: crank the wattage high enough for smooth frame rates in open-world releases, and the battery drained in seventy minutes while the rear exhaust hummed like a hairdryer.',
          'The latest generation of custom low-voltage mobile silicon resolves that bottleneck from the memory controller upward. By pairing wide LPDDR5X bandwidth with dedicated neural upscaling blocks tuned specifically for 7-inch and 8-inch displays, developers can target native 60fps motion clarity while keeping total system draw under 15 watts.'
        ]
      },
      {
        heading: 'Verified Portable Profiles Become Standard',
        paragraphs: [
          'Equally important is software discipline. Major PC and console publishers now ship dedicated "Handheld Balanced" presets on launch day—pre-configuring volumetric fog, shadow cascade distances, and shader caches before a player ever opens the graphics menu.'
        ]
      }
    ]
  },
  {
    id: 'european-contactless-transit-standard',
    slug: 'twelve-european-cities-unified-transit-ticketing',
    category: 'News',
    title: 'Twelve European Rail and Metro Networks Unify Contactless Fare Clearing',
    deck: 'A shared open-loop settlement protocol allows commuters and international travelers to tap a single payment card across regional rail, tram, and airport express lines without local apps.',
    author: 'Hannah Lindqvist',
    authorRole: 'Infrastructure & Policy Desk',
    publishedAt: 'December 13, 2026',
    readTimeMinutes: 5,
    tier: 'feature',
    imageUrl: '/src/assets/images/feature_news_global_1797323453238.jpg',
    imageCaption: 'Fig. 4 — Morning commuter flow inside a modernized European intermodal rail concourse.',
    imageAlt: 'Sunlit modern glass metropolitan transit atrium at early morning golden hour',
    pullQuote: 'Removing fare-zone guesswork at the ticket barrier has increased off-peak intercity rail ridership by nearly a fifth in pilot corridors.',
    sections: [
      {
        paragraphs: [
          'Navigating Europe’s regional rail networks has long required a pocketful of local transit apps, paper magnetic tickets, and confusing zone maps. This week, transit authorities spanning twelve metropolitan corridors—from Zurich and Munich to Lyon and Milan—activated a unified open-loop fare-capping ledger.',
          'Under the system, riders simply tap any contactless debit card or mobile wallet at entry and exit gates. Back-office clearing engines automatically calculate the lowest daily or weekly fare cap across municipal boundaries without requiring advance registration.'
        ]
      },
      {
        heading: 'Frictionless Cross-Border Commuting',
        paragraphs: [
          'Transport economists note that eliminating ticket-kiosk queues saves an estimated 4.2 million passenger hours annually at major interchange stations while cutting hardware maintenance costs for regional operators.'
        ]
      }
    ]
  },
  {
    id: 'spatial-live-concerts-broadcasts',
    slug: 'interactive-live-concerts-spatial-broadcasts',
    category: 'Entertainment',
    title: 'Acoustic Precision Meets Global Reach: How Live Concert Broadcasts Reinvented Tour Economics',
    deck: 'Artists are pairing intimate 2,000-seat residency halls with multi-angle lossless audio streams that sell out virtual front-row passes worldwide.',
    author: 'Elena Rostova',
    authorRole: 'Music & Culture Critic',
    publishedAt: 'December 12, 2026',
    readTimeMinutes: 6,
    tier: 'feature',
    imageUrl: '/src/assets/images/feature_entertainment_stage_1797323453728.jpg',
    imageCaption: 'Fig. 5 — Soundcheck inside a historic wood-paneled hall outfitted with discrete spatial array microphones.',
    imageAlt: 'Historic acoustic concert hall stage during soundcheck with grand piano and warm tungsten lights',
    pullQuote: 'Instead of rushing through forty arena dates, performers can anchor a week-long acoustic residency and still reach half a million paying listeners.',
    sections: [
      {
        paragraphs: [
          'Touring logistics have squeezed mid-tier and headline musicians alike over the past four years, with freight, crew travel, and insurance costs eroding margins even on sold-out dates. A growing cohort of artists has responded not by scaling up to larger stadiums, but by embracing smaller rooms engineered for broadcast.',
          'Equipped with ambisonic ceiling arrays and low-latency cinema lenses, historic theaters are hosting multi-night residencies where every note is mixed live in spatial audio for home listeners. Ticketed stream passes—bundled with lossless digital recordings and liner notes—now routinely account for 25% to 35% of total tour revenue.'
        ]
      },
      {
        heading: 'Designing for Listeners Beyond the Back Row',
        paragraphs: [
          'For audiences priced out of secondary ticket markets or living outside major touring capitals, the format preserves the unedited tension of live performance without compressed smartphone audio.'
        ]
      }
    ]
  },
  {
    id: 'formula-aero-ruleset-title-race',
    slug: 'formula-aero-ruleset-tightest-constructor-race',
    category: 'Sports',
    title: 'Active Aerodynamics and Smaller Chassis Spark Tightest Constructor Battle in a Decade',
    deck: 'Narrower wheelbases and standardized ground-effect floors have cut dirty-air wake turbulence, putting overtaking skill back at the center of Sunday strategy.',
    author: 'Julian Mercer',
    authorRole: 'Motorsport Analyst',
    publishedAt: 'December 12, 2026',
    readTimeMinutes: 6,
    tier: 'feature',
    imageUrl: '/src/assets/images/feature_motorsport_track_1797323455118.jpg',
    imageCaption: 'Fig. 6 — Testing active front-wing load profiles on damp asphalt during late-afternoon winter sessions.',
    imageAlt: 'Matte-carbon open-wheel formula race car taking an apex on damp asphalt at dusk',
    pullQuote: 'When a trailing car keeps 85% of its front-end grip inside two car lengths, defensive driving becomes an art of placement rather than waiting on pit stops.',
    sections: [
      {
        paragraphs: [
          'For years, open-wheel fans grew accustomed to watching faster cars stall a second and a half behind slower rivals, trapped in turbulent aerodynamic wake until a pit-lane undercut offered the only clean path forward. The 2026 technical regulations set out to fix that geometry directly by trimming overall car width, shortening the wheelbase, and introducing low-drag straight-line wing modes.',
          'Across the season’s twenty-four rounds, four constructors separated by fewer than forty points entering the final month proved the concept works. Drivers can now hold side-by-side lines through sweeping medium-speed corners without overheating front tires.'
        ]
      }
    ]
  },
  {
    id: 'prestige-scifi-mid-budget-boom',
    slug: 'prestige-scifi-mid-budget-streaming-boom',
    category: 'Streaming',
    title: 'Why Mid-Budget Prestige Sci-Fi Is Quietly Winning the Streaming Retention Battle',
    deck: 'Tightly scripted $35M–$55M speculative dramas are outperforming sprawling $200M franchise epics on episode completion and word-of-mouth referrals.',
    author: 'Claire Vance',
    authorRole: 'Senior Film & Streaming Editor',
    publishedAt: 'December 11, 2026',
    readTimeMinutes: 5,
    tier: 'dispatch',
    imageAlt: 'Editorial plate for Streaming analysis on mid-budget prestige sci-fi series',
    sections: [
      {
        paragraphs: [
          'Every streaming platform spent the early 2020s chasing nine-figure fantasy flagships designed to dominate billboards. Yet subscriber analytics released across major content libraries this season highlight a far leaner winner: character-driven speculative series produced between $35 million and $55 million per season.',
          'Without massive visual-effects pipelines delaying production by two years between seasons, these shows return on reliable annual schedules—keeping fan theories alive and maintaining completion rates above 78%.'
        ]
      }
    ]
  },
  {
    id: 'physical-media-4k-restoration-comeback',
    slug: 'physical-media-4k-uhd-collector-comeback',
    category: 'Streaming',
    title: 'Bitrates and Ownership: Why 4K Physical Media Found a Younger Collector Base',
    deck: 'As streaming catalogs rotate licenses monthly, boutique restoration labels report double-digit growth in Ultra HD Blu-ray pre-orders among under-35 cinephiles.',
    author: 'Owen Pritchard',
    authorRole: 'Home Entertainment Columnist',
    publishedAt: 'December 10, 2026',
    readTimeMinutes: 5,
    tier: 'dispatch',
    imageAlt: 'Editorial plate for 4K Ultra HD physical media and film preservation report',
    sections: [
      {
        paragraphs: [
          'Even high-tier 4K streaming feeds compress dark cinema shadows down to 15 to 25 megabits per second. A dual-layer or triple-layer Ultra HD disc routinely pushes 80 to 100 megabits per second alongside uncompressed lossless audio tracks.',
          'Paired with sudden licensing removals across digital storefronts, younger film enthusiasts are rebuilding compact curated shelves—not out of nostalgia, but to guarantee permanent access to restored director-approved transfers.'
        ]
      }
    ]
  },
  {
    id: 'late-night-short-form-discovery',
    slug: 'late-night-television-short-form-discovery',
    category: 'Entertainment',
    title: 'How Vertical Clips Turned Late-Night Monologues Into Morning Watch Habits',
    deck: 'Network entertainment producers have redesigned studio lighting, camera blocking, and guest pacing around next-morning digital syndication.',
    author: 'Elena Rostova',
    authorRole: 'Music & Culture Critic',
    publishedAt: 'December 10, 2026',
    readTimeMinutes: 4,
    tier: 'dispatch',
    imageAlt: 'Editorial plate for Entertainment report on broadcast syndication and digital clips',
    sections: [
      {
        paragraphs: [
          'Fewer viewers tune in at 11:35 p.m. on linear broadcast television, yet top comedy and interview clips draw larger total reach than they did fifteen years ago. Showrunners now cut clean, self-contained five-minute segments ready for morning commutes and podcast feeds before the studio audience finishes applauding.'
        ]
      }
    ]
  },
  {
    id: 'trans-pacific-subsea-fiber-records',
    slug: 'trans-pacific-subsea-fiber-bandwidth-records',
    category: 'News',
    title: 'New 24-Fiber-Pair Subsea Cables Double Trans-Pacific Capacity Ahead of Schedule',
    deck: 'Next-generation optical repeaters powered by high-efficiency shore stations cut latency by 11 milliseconds between Tokyo, Singapore, and West Coast hubs.',
    author: 'Hannah Lindqvist',
    authorRole: 'Infrastructure & Policy Desk',
    publishedAt: 'December 9, 2026',
    readTimeMinutes: 5,
    tier: 'dispatch',
    imageAlt: 'Editorial plate for Global News report on trans-Pacific subsea fiber cables',
    sections: [
      {
        paragraphs: [
          'More than 98% of intercontinental internet traffic, cloud gaming packets, and live sports feeds still travel across ocean-floor fiber optic cables. Engineers completing the newest trans-Pacific trunk lines confirmed this week that spatial-division multiplexing has doubled capacity per cable sheath without expanding deep-water trench footprints.'
        ]
      }
    ]
  },
  {
    id: 'nba-shot-quality-coaching-models',
    slug: 'nba-shot-quality-models-late-quarter-coaching',
    category: 'Sports',
    title: 'Courtside Telemetry: How Real-Time Shot-Quality Models Altered Fourth-Quarter Rotations',
    deck: 'Bench assistants now track defender closeout velocity and rim-gravity spacing live, triggering timeout adjustments two possessions earlier than traditional box scores.',
    author: 'Marcus Sterling',
    authorRole: 'Chief Football & Basketball Correspondent',
    publishedAt: 'December 8, 2026',
    readTimeMinutes: 5,
    tier: 'dispatch',
    imageAlt: 'Editorial plate for Sports analytics report on NBA fourth-quarter shot quality',
    sections: [
      {
        paragraphs: [
          'A contested step-back three that happens to drop used to mask a stagnant offensive possession. With optical player-tracking cameras sampling floor coordinates 60 times per second, coaching benches now evaluate expected shot quality in real time—identifying subtle fatigue in corner-three closeouts before a 10-0 run even materializes.'
        ]
      }
    ]
  },
  {
    id: 'indie-coop-roguelikes-steam-charts',
    slug: 'indie-coop-roguelikes-winter-steam-charts',
    category: 'Gaming',
    title: 'Small-Team Co-Op Roguelikes and Extraction Shooters Dominate Winter PC Charts',
    deck: 'Tightly scoped four-player loops with zero battle-pass bloat are holding hundreds of thousands of concurrent PC players through word-of-mouth.',
    author: 'Devon Takahashi',
    authorRole: 'Hardware & PC Gaming Editor',
    publishedAt: 'December 7, 2026',
    readTimeMinutes: 6,
    tier: 'dispatch',
    imageAlt: 'Editorial plate for Gaming report on indie co-op roguelikes and Steam concurrency',
    sections: [
      {
        paragraphs: [
          'The biggest surprise on PC storefronts this winter isn’t an open-world sequel with a nine-figure marketing budget. Instead, teams of eight to twenty-five developers are claiming top concurrent-player slots with $20-to-$30 cooperative roguelikes and tactical extraction games built around 25-minute sessions, crisp ping systems, and zero predatory monetization.'
        ]
      }
    ]
  }
];
