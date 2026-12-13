/**
 * JESUS GLORY CENTRE MINISTRIES — EDITABLE SITE CONTENT
 * -----------------------------------------------------
 * Everything the visitor reads lives in this file. Update text, images,
 * links and placeholder details here — no component edits are required.
 *
 * IMPORTANT: Details that were not supplied (official history, some leader names,
 * dates, service times, phone/email and M-Pesa numbers) are deliberately left
 * as clearly marked placeholders. Replace them with confirmed information.
 */

// Pexels helper kept for reference; site now uses church-supplied photos below.
const px = (id, width = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

/** Official YouTube channel supplied by the church. */
export const youtubeChannel = 'https://www.youtube.com/@JesusGloryCentreMinistries';

/**
 * LIVE SERVICES — streamed from the church's official YouTube channel.
 * The player below automatically follows whatever is live on the channel.
 * To pin a specific stream instead (for example a service that has ended),
 * paste its YouTube video ID into `pinnedVideoId` (e.g. 'weT28cepQd0').
 */
export const youtubeLive = {
  channelId: 'UChseUyxrDjr_d9jJ3_BLQ0A',
  channelUrl: youtubeChannel,
  liveUrl: `${youtubeChannel}/live`,
  subscribeUrl: `${youtubeChannel}?sub_confirmation=1`,
  pinnedVideoId: '',
};

export const site = {
  name: 'Jesus Glory Centre Ministries',
  shortName: 'Jesus Glory Centre',
  location: 'Thogoto, Kenya',
  tagline: 'A Place of Faith, Hope, Love and Transformation.',
  description:
    'A Christ-centred, Bible-teaching church family in Thogoto, Kenya, committed to helping people encounter God, grow in faith and serve their community.',
  notice:
    'Items marked “TBC”, “to be confirmed” or “placeholder” are sample details. Please contact the church office for confirmed information.',
  phone: 'Phone number to be supplied by the church office',
  email: 'jgcmchurch@gmail.com',
  whatsapp: 'https://wa.me/?text=Hello%20Jesus%20Glory%20Centre%20Ministries%2C%20I%20would%20like%20to%20speak%20with%20you.',
  // Official church location (confirmed by the church).
  maps: 'https://www.google.com/maps?q=Jesus+Glory+Centre+Ministries,Thogoto,Kenya&ll=-1.2757265,36.6753759&z=17&output=embed',
  mapsLink: 'https://www.google.com/maps/dir/?api=1&destination=-1.2757265,36.6753759',
  social: [
    {
      label: 'Jesus Glory Centre Ministries on Facebook',
      href: 'https://www.facebook.com/profile.php?id=61553868070053',
      network: 'facebook',
    },
    {
      label: 'Jesus Glory Centre Ministries on YouTube',
      href: youtubeChannel,
      network: 'youtube',
    },
    {
      label: 'Jesus Glory Centre Ministries on Instagram',
      href: 'https://www.instagram.com/jgcmchurch/',
      network: 'instagram',
    },
  ],
};

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const images = {
  // Church-supplied photographs (optimised for web).
  // Local hero photograph supplied by the church (optimised for web).
  hero: asset('images/hero.jpg'),
  churchGrounds: asset('images/church-grounds.jpg'),
  // Breaking The Alabaster Worship Experience
  worship: asset('images/alabaster-1.jpg'),
  congregation: asset('images/alabaster-2.jpg'),
  prayer: asset('images/alabaster-3.jpg'),
  bible: asset('images/alabaster-4.jpg'),
  interior: asset('images/alabaster-5.jpg'),
  choir: asset('images/alabaster-6.jpg'),
  // National Annual Conference at JGCM 2026
  celebration: asset('images/conference-1.jpg'),
  celebrationAlt: asset('images/conference-2.jpg'),
  pulpit: asset('images/conference-3.jpg'),
  // Aliases for other sections (kept so existing references still work)
  youth: asset('images/alabaster-6.jpg'),
  youthGroup: asset('images/alabaster-2.jpg'),
  children: asset('images/alabaster-4.jpg'),
  childrenClass: asset('images/alabaster-4.jpg'),
  women: asset('images/alabaster-2.jpg'),
  womenGroup: asset('images/alabaster-2.jpg'),
  men: asset('images/conference-1.jpg'),
  menGroup: asset('images/conference-1.jpg'),
  outreach: asset('images/conference-2.jpg'),
  outreachTeam: asset('images/conference-1.jpg'),
  cross: asset('images/alabaster-1.jpg'),
  hands: asset('images/alabaster-3.jpg'),
  choirAfrica: asset('images/alabaster-6.jpg'),
  choirLarge: asset('images/alabaster-2.jpg'),
  kenyaChurch: asset('images/church-grounds.jpg'),
};

/** Church-supplied Breaking The Alabaster Worship Experience photographs. */
export const alabasterPhotos = [
  { src: asset('images/alabaster-1.jpg'), title: 'Breaking The Alabaster Worship Experience' },
  { src: asset('images/alabaster-2.jpg'), title: 'Breaking The Alabaster Worship Experience' },
  { src: asset('images/alabaster-3.jpg'), title: 'Breaking The Alabaster Worship Experience' },
  { src: asset('images/alabaster-4.jpg'), title: 'Breaking The Alabaster Worship Experience' },
  { src: asset('images/alabaster-5.jpg'), title: 'Breaking The Alabaster Worship Experience' },
  { src: asset('images/alabaster-6.jpg'), title: 'Breaking The Alabaster Worship Experience' },
];

/** Church-supplied praise and worship photographs (Breaking The Alabaster Worship Experience). */
export const praisePhotos = [
  { src: asset('images/praise-2.jpg'), title: 'Praise and Worship' },
  { src: asset('images/praise-3.jpg'), title: 'Praise and Worship' },
  { src: asset('images/praise-4.jpg'), title: 'Praise and Worship' },
  { src: asset('images/praise-5.jpg'), title: 'Praise and Worship' },
  { src: asset('images/praise-6.jpg'), title: 'Praise and Worship' },
  { src: asset('images/praise-7.jpg'), title: 'Praise and Worship' },
];

/** Church-supplied National Annual Conference at JGCM 2026 photographs. */
export const conferencePhotos = [
  { src: asset('images/conference-1.jpg'), title: 'National Annual Conference at JGCM 2026' },
  { src: asset('images/conference-2.jpg'), title: 'National Annual Conference at JGCM 2026' },
  { src: asset('images/conference-3.jpg'), title: 'National Annual Conference at JGCM 2026' },
];

/** Church-supplied Youth Ministry photographs (optimised for web). */
export const youthPhotos = [
  { src: asset('images/youth-1.jpg'), title: 'Youth Ministry Moment' },
  { src: asset('images/youth-2.jpg'), title: 'Youth Fellowship' },
  { src: asset('images/youth-3.jpg'), title: 'Youth Gathering' },
];

/** Church-supplied Sunday School Rally photographs (optimised for web). */
export const childrenPhotos = [
  { src: asset('images/children-1.jpg'), title: 'Sunday School Rally · Photo 1' },
  { src: asset('images/children-2.jpg'), title: 'Sunday School Rally · Photo 2' },
  { src: asset('images/children-3.jpg'), title: 'Sunday School Rally · Photo 3' },
  { src: asset('images/children-4.jpg'), title: 'Sunday School Rally · Photo 4' },
  { src: asset('images/children-5.jpg'), title: 'Sunday School Rally · Photo 5' },
];

/** Church-supplied Woman Arise & Build Conference photographs (optimised for web). */
export const womenPhotos = [
  { src: asset('images/women-1.jpg'), title: 'Woman Arise & Build Conference · Photo 1' },
  { src: asset('images/women-2.jpg'), title: 'Woman Arise & Build Conference · Photo 2' },
  { src: asset('images/women-3.jpg'), title: 'Woman Arise & Build Conference · Photo 3' },
  { src: asset('images/women-4.jpg'), title: 'Woman Arise & Build Conference · Photo 4' },
  { src: asset('images/women-5.jpg'), title: 'Woman Arise & Build Conference · Photo 5' },
  { src: asset('images/women-6.jpg'), title: 'Woman Arise & Build Conference · Photo 6' },
];

export const nav = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  {
    label: 'Our Ministries',
    path: '/ministries',
    children: [
      { label: 'Youth Ministry', path: '/ministries/youth' },
      { label: "Children's Ministry", path: '/ministries/children' },
      { label: "Women's Ministry", path: '/ministries/women' },
      { label: "Men's Ministry", path: '/ministries/men' },
      { label: 'Worship & Praise', path: '/ministries/worship' },
      { label: 'Evangelism & Outreach', path: '/ministries/outreach' },
    ],
  },
  { label: 'Services', path: '/services' },
  {
    label: 'Sermons',
    path: '/sermons',
    children: [
      { label: 'All Messages', path: '/sermons' },
      { label: 'Faith', path: '/sermons?category=Faith' },
      { label: 'Hope', path: '/sermons?category=Hope' },
      { label: 'Discipleship', path: '/sermons?category=Discipleship' },
      { label: 'Prayer', path: '/sermons?category=Prayer' },
    ],
  },
  { label: 'Events', path: '/events' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Giving', path: '/giving' },
  { label: 'Contact Us', path: '/contact' },
];

export const home = {
  welcome: 'Welcome to Jesus Glory Centre Ministries.',
  tagline: 'A Place of Faith, Hope, Love and Transformation.',
  intro: [
    'We are a church family in Thogoto, Kenya, gathering to worship God, study His Word and walk together in faith. Everyone is welcome — whether you have followed Christ for years or are exploring faith for the first time.',
    'Our heart is to see lives transformed by the gospel, families strengthened, and our community touched by the love of Christ.',
  ],
  leadershipQuote: {
    text: '“Our desire is simple: to be a church where people meet Jesus, discover their purpose and are equipped to live a life of faith that changes the world around them.”',
    attribution: 'Church Leadership — Jesus Glory Centre Ministries',
    image: images.pulpit,
  },
};

export const about = {
  intro:
    'Get to know the heart, conviction and calling of Jesus Glory Centre Ministries in Thogoto, Kenya.',
  who: {
    title: 'Who We Are',
    paragraphs: [
      'Jesus Glory Centre Ministries is a Christian church family in Thogoto, Kenya. We come together as people of different ages, backgrounds and stories, united by one faith in Jesus Christ and a shared desire to honour God.',
      'We believe church is more than a building — it is a community of believers worshipping, learning, praying and serving together. Our gatherings are centred on the Bible, heartfelt worship, honest prayer and practical fellowship.',
    ],
    image: images.congregation,
  },
  history: {
    title: 'Our Church History',
    paragraphs: [
      'The complete official history of Jesus Glory Centre Ministries has not been provided for this website. This section is ready to receive the church’s founding story, key milestones and the testimonies of God’s faithfulness over the years.',
      'Once confirmed by the church leadership, this space can share when the congregation began, the people who helped establish it, and the moments that shaped its identity in Thogoto and beyond.',
    ],
    note: 'History details are placeholders — add the confirmed story here in siteData.js.',
    image: images.churchGrounds,
  },
  vision: {
    title: 'Our Vision',
    text: 'To be a vibrant, Christ-centred church family that raises disciples who love God, serve others and live out the gospel in Thogoto, Kenya and beyond.',
    scripture: '“Go therefore and make disciples of all nations…” — Matthew 28:19',
    image: images.cross,
  },
  mission: {
    title: 'Our Mission',
    text: 'To worship God in spirit and truth, teach the whole counsel of Scripture, nurture authentic fellowship, equip believers for service and share the hope of Christ with our community.',
    image: images.worship,
  },
  beliefs: [
    {
      title: 'The Bible',
      text: 'We believe the Bible is the inspired and authoritative Word of God, our guide for faith and daily living.',
      scripture: '2 Timothy 3:16–17',
    },
    {
      title: 'Jesus Christ',
      text: 'We believe Jesus Christ is the Son of God, our Saviour and Lord, who died, rose again and lives forever.',
      scripture: 'John 3:16',
    },
    {
      title: 'Salvation by Grace',
      text: 'We believe salvation is a gift of God’s grace, received through faith in Christ, not by human works.',
      scripture: 'Ephesians 2:8–9',
    },
    {
      title: 'The Church',
      text: 'We believe the church is God’s family — a community for worship, discipleship, fellowship and mission.',
      scripture: 'Acts 2:42–47',
    },
    {
      title: 'Prayer',
      text: 'We believe prayer is a vital means of grace, drawing us close to God and aligning our hearts with His will.',
      scripture: 'Philippians 4:6–7',
    },
    {
      title: 'The Hope to Come',
      text: 'We believe in the promised return of Christ and the hope of eternal life with Him.',
      scripture: 'Titus 2:13',
    },
  ],
  values: [
    { title: 'Christ Centred', text: 'Keeping Jesus at the centre of all we say, do and become.' },
    { title: 'Bible Rooted', text: 'Teaching and applying Scripture with faithfulness and clarity.' },
    { title: 'Prayerful', text: 'Depending on God in every decision, season and opportunity.' },
    { title: 'Welcoming', text: 'Making room for every person to belong and be loved.' },
    { title: 'Serving', text: 'Using our gifts to strengthen the church and bless our community.' },
    { title: 'Integrity', text: 'Living transparently, honestly and accountably before God and people.' },
  ],
  leadership: [
    // Confirmed by the church: Bishop Geoffrey Gachie (photograph supplied).
    { role: 'Bishop', name: 'Geoffrey Gachie', image: asset('images/bishop-geoffrey-gachie.jpg') },
    { role: 'Associate Pastor', name: 'Name to be confirmed', image: images.bible },
    { role: 'Worship Leader', name: 'Name to be confirmed', image: images.choir },
    { role: 'Ministry Coordinators', name: 'Names to be confirmed', image: images.prayer },
  ],
  purpose: {
    title: 'Our Spiritual Purpose',
    text: 'We exist to glorify God by forming mature disciples of Jesus Christ. That purpose shapes our worship, our teaching, our care for one another and our outreach to the neighbourhood around us in Thogoto.',
    image: images.hands,
  },
};

export const ministries = [
  {
    slug: 'youth',
    name: 'Youth Ministry',
    tagline: 'Growing strong in faith, together.',
    short: 'A welcoming space for young people to encounter God, build friendships and discover purpose.',
    image: youthPhotos[0].src,
    icon: 'users',
    gallery: youthPhotos,
    purpose:
      'To help young people know Christ personally, understand His Word and live a life of purpose, integrity and hope. We create a safe, encouraging environment where questions are welcome and every young person is valued.',
    activities: [
      'Weekly youth fellowship and Bible discussion',
      'Prayer, worship and mentoring moments',
      'Outings, service projects and creative workshops',
      'Leadership training and discipleship groups',
    ],
    goals: [
      'Build a generation grounded in Scripture and prayer',
      'Develop character, confidence and spiritual maturity',
      'Create lasting, Christ-centred friendships',
      'Equip young people to serve in church and community',
    ],
    join: [
      'Join a youth fellowship gathering (schedule TBC)',
      'Speak to a ministry coordinator after a Sunday service',
      'Sign up through the contact form on this website',
    ],
    scripture: '“Do not let anyone look down on you because you are young…” — 1 Timothy 4:12',
  },
  {
    slug: 'children',
    name: "Children's Ministry",
    tagline: 'Little hearts, big faith.',
    short: 'Nurturing children with the love of Christ through Bible stories, worship and play.',
    image: childrenPhotos[0].src,
    icon: 'smile',
    gallery: childrenPhotos,
    purpose:
      'To lay a loving, biblical foundation for children so they can grow up knowing God, trusting His Word and experiencing His goodness. We aim to make church a joyful and safe place for every child.',
    activities: [
      'Age-appropriate Bible lessons and storytelling',
      'Songs, crafts and interactive worship',
      'Memory verses and simple prayer time',
      'Family support and children’s celebrations',
    ],
    goals: [
      'Teach children the foundational truths of the Christian faith',
      'Help children feel safe, seen and loved',
      'Partner with parents and guardians in discipleship',
      'Cultivate habits of prayer, worship and kindness',
    ],
    join: [
      'Bring your child to a Sunday gathering (check-in details TBC)',
      'Ask at the welcome desk about children’s classes',
      'Contact the church office for safeguarding information',
    ],
    scripture: '“Let the little children come to me…” — Matthew 19:14',
  },
  {
    slug: 'women',
    name: "Women's Ministry",
    tagline: 'Faith, friendship and purpose.',
    short: 'A sisterhood of women growing in Christ, prayer and mutual encouragement.',
    image: womenPhotos[0].src,
    icon: 'heart',
    gallery: womenPhotos,
    purpose:
      'To create a space where women can grow in their relationship with God, support one another through every season and discover the unique purpose God has given them.',
    activities: [
      'Bible study and prayer gatherings',
      'Fellowship, mentoring and life-stage groups',
      'Community care and practical support',
      'Conferences, retreats and celebration events',
    ],
    goals: [
      'Deepen women’s understanding of Scripture',
      'Build authentic, encouraging relationships',
      'Raise women who serve and lead with humility',
      'Support families and the wider community',
    ],
    join: [
      'Attend a women’s gathering (schedule TBC)',
      'Connect with a ministry coordinator after service',
      'Use the contact form to request more information',
    ],
    scripture: '“She is clothed with strength and dignity…” — Proverbs 31:25',
  },
  {
    slug: 'men',
    name: "Men's Ministry",
    tagline: 'Strong faith. Strong families.',
    short: 'Helping men grow as followers of Christ, husbands, fathers and servant leaders.',
    image: images.men,
    icon: 'shield',
    purpose:
      'To help men live faithful, disciplined and purposeful lives. We provide a place for honest fellowship, biblical teaching and practical support as men serve God in their families, work and community.',
    activities: [
      'Men’s Bible study and prayer',
      'Fellowship, accountability and mentoring',
      'Service projects and community help',
      'Family and leadership workshops',
    ],
    goals: [
      'Cultivate spiritual maturity and integrity',
      'Strengthen marriages and family life',
      'Encourage responsible, servant-hearted leadership',
      'Mobilise men for mission and outreach',
    ],
    join: [
      'Join a men’s fellowship meeting (schedule TBC)',
      'Speak with a ministry coordinator after a service',
      'Send a message through the contact page',
    ],
    scripture: '“Be strong and courageous… be strong and very courageous.” — Joshua 1:9',
  },
  {
    slug: 'worship',
    name: 'Worship & Praise Team',
    tagline: 'Lifting hearts to God.',
    short: 'Leading the church into heartfelt, biblical worship through music and prayer.',
    image: praisePhotos[0].src,
    icon: 'music',
    gallery: praisePhotos,
    purpose:
      'To lead God’s people into genuine worship that honours Him and builds the body of Christ. We value excellence, humility and spiritual preparation as much as musical skill.',
    activities: [
      'Sunday worship leading and rehearsals',
      'Choir, band and vocal training',
      'Songwriting and creative ministry',
      'Special worship nights and recordings',
    ],
    goals: [
      'Lead worship with biblical truth and sincere hearts',
      'Develop gifts and skills for service',
      'Create space for the congregation to encounter God',
      'Support other ministries with music and prayer',
    ],
    join: [
      'Attend a rehearsal open day (schedule TBC)',
      'Introduce yourself to the worship coordinator',
      'Share your musical experience through the contact form',
    ],
    scripture: '“Let everything that has breath praise the Lord.” — Psalm 150:6',
  },
  {
    slug: 'outreach',
    name: 'Evangelism & Outreach',
    tagline: 'Faith that reaches out.',
    short: 'Sharing the gospel and practical love with the community around Thogoto.',
    image: images.outreach,
    icon: 'globe',
    purpose:
      'To take the love and message of Christ beyond the church walls. We believe faith is lived out in service, compassion and clear, respectful witness to the hope we have in Jesus.',
    activities: [
      'Neighbourhood visits and personal evangelism',
      'Community care and practical support',
      'Hospital, home and prison visitation (where open)',
      'Outreach events, distributions and partnerships',
    ],
    goals: [
      'Share the gospel with people in our community',
      'Demonstrate Christ’s love through practical service',
      'Equip believers to witness confidently',
      'Build relationships that lead to lasting discipleship',
    ],
    join: [
      'Join an outreach briefing (schedule TBC)',
      'Offer your time, skills or resources',
      'Contact the church office to partner with the team',
    ],
    scripture: '“Let your light shine before others…” — Matthew 5:16',
  },
];

export const services = [
  {
    name: 'Sunday Worship',
    day: 'Sunday',
    time: 'Time to be confirmed',
    venue: 'Main sanctuary — Thogoto, Kenya',
    description:
      'Our main gathering for worship, Bible teaching, prayer and fellowship. Children’s and youth programmes run alongside the service where available.',
    image: images.worship,
    icon: 'sun',
  },
  {
    name: 'Bible Study',
    day: 'Day to be confirmed',
    time: 'Time to be confirmed',
    venue: 'Church premises / small groups',
    description:
      'A deeper look at Scripture with space for questions, discussion and application. Suitable for new believers and seasoned Christians alike.',
    image: images.bible,
    icon: 'book',
  },
  {
    name: 'Prayer Meeting',
    day: 'Day to be confirmed',
    time: 'Time to be confirmed',
    venue: 'Prayer room / main sanctuary',
    description:
      'A dedicated time to seek God together in prayer, thanksgiving and intercession for our church, families and community.',
    image: images.prayer,
    icon: 'pray',
  },
  {
    name: 'Midweek Fellowship',
    day: 'Day to be confirmed',
    time: 'Time to be confirmed',
    venue: 'Fellowship hall / homes',
    description:
      'A relaxed midweek gathering for encouragement, sharing, teaching and building authentic relationships as a church family.',
    image: images.churchGrounds,
    icon: 'users',
  },
  {
    name: 'Special Church Services',
    day: 'Announced in advance',
    time: 'To be announced',
    venue: 'Main sanctuary / event venue',
    description:
      'Seasonal and special gatherings — including celebrations, conferences, worship nights and services of prayer. Details are shared on the Events page as they are confirmed.',
    image: images.celebration,
    icon: 'sparkles',
  },
];

/** Sermon videos sourced from the church's official YouTube channel.
 *  Add new messages by copying an entry and updating the YouTube video ID. */
const yt = (id) => `https://www.youtube-nocookie.com/embed/${id}`;
const thumb = (id) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

export const sermons = [
  {
    id: 'all-round-growth-through-the-holy-spirit',
    title: 'All Round Growth Through The Holy Spirit',
    category: 'Discipleship',
    series: 'Wednesday Bible Study',
    source: 'Rev Dr Lizzie Gachie · Jesus Glory Centre Ministries',
    description:
      'A Wednesday Bible Study message on all-round growth through the Holy Spirit — building a life shaped by God’s presence and Word.',
    scripture: 'See video for Scripture',
    featured: true,
    official: true,
    video: yt('XnRI2YqkEvE'),
    watchUrl: 'https://www.youtube.com/watch?v=XnRI2YqkEvE',
    audio: null,
    image: thumb('XnRI2YqkEvE'),
  },
  {
    id: 'personal-preparation-for-sacrifice',
    title: 'Personal Preparation for Sacrifice',
    category: 'Discipleship',
    series: 'Wednesday Bible Study',
    source: 'Bishop Geoffrey Gachie · Jesus Glory Centre Ministries',
    description:
      'A teaching on preparing our hearts and lives as a living sacrifice before God, from the church’s Wednesday Bible Study.',
    scripture: 'See video for Scripture',
    featured: false,
    official: true,
    video: yt('yEFvvkAVUKc'),
    watchUrl: 'https://www.youtube.com/watch?v=yEFvvkAVUKc',
    audio: null,
    image: thumb('yEFvvkAVUKc'),
  },
  {
    id: 'the-god-of-revelation',
    title: 'The God of Revelation',
    category: 'Faith',
    series: 'Sunday Service',
    source: 'Pst. Ann Wamaitha · Jesus Glory Centre Ministries',
    description:
      'A message about knowing the God who reveals Himself — strengthening faith through a deeper encounter with His Word.',
    scripture: 'See video for Scripture',
    featured: false,
    official: true,
    video: yt('TEtsVKNN4Io'),
    watchUrl: 'https://www.youtube.com/watch?v=TEtsVKNN4Io',
    audio: null,
    image: thumb('TEtsVKNN4Io'),
  },
  {
    id: 'without-me-you-can-do-nothing',
    title: 'Without Me You Can Do Nothing',
    category: 'Faith',
    series: 'Month of More Than Enough',
    source: 'Pst. Carl Headley · Jesus Glory Centre Ministries',
    description:
      'A call to wholehearted dependence on Christ — the kind of faith that bears lasting fruit.',
    scripture: 'See video for Scripture',
    featured: false,
    official: true,
    video: yt('BCRVi1smtX0'),
    watchUrl: 'https://www.youtube.com/watch?v=BCRVi1smtX0',
    audio: null,
    image: thumb('BCRVi1smtX0'),
  },
  {
    id: 'thogoto-prayer-day',
    title: 'Thogoto Prayer Day',
    category: 'Prayer',
    series: 'Prayer Day Sermon',
    source: 'Jesus Glory Centre Ministries',
    description:
      'A sermon from Thogoto Prayer Day, calling the church to seek God together in united prayer.',
    scripture: 'See video for Scripture',
    featured: false,
    official: true,
    video: yt('vv_kctC54b0'),
    watchUrl: 'https://www.youtube.com/watch?v=vv_kctC54b0',
    audio: null,
    image: thumb('vv_kctC54b0'),
  },
  {
    id: 'making-room-for-divine-visitation',
    title: 'Making Room for Divine Visitation',
    category: 'Prayer',
    series: 'Wednesday Bible Study',
    source: 'Rev Dr Lizzie Gachie · Jesus Glory Centre Ministries',
    description:
      'A Wednesday Bible Study on creating space for God — through prayer, expectation and surrender.',
    scripture: 'See video for Scripture',
    featured: false,
    official: true,
    video: yt('Ldf5K0_yz2Y'),
    watchUrl: 'https://www.youtube.com/watch?v=Ldf5K0_yz2Y',
    audio: null,
    image: thumb('Ldf5K0_yz2Y'),
  },
  {
    id: 'the-journey-to-unspeakable-joy',
    title: 'The Journey to Unspeakable Joy',
    category: 'Hope',
    series: 'Wednesday Bible Study',
    source: 'Pst. Wole Adegbile · Jesus Glory Centre Ministries',
    description:
      'An encouraging message about the journey into the joy God gives — a hope that holds firm in every season.',
    scripture: 'See video for Scripture',
    featured: false,
    official: true,
    video: yt('qqHgmmEWAKI'),
    watchUrl: 'https://www.youtube.com/watch?v=qqHgmmEWAKI',
    audio: null,
    image: thumb('qqHgmmEWAKI'),
  },
  {
    id: 'the-mercy-of-god',
    title: 'The Mercy of God',
    category: 'Hope',
    series: 'Wednesday Bible Study',
    source: 'Eld. Joseph Musyoki · Jesus Glory Centre Ministries',
    description:
      'A Bible study on the mercy of God — the hope and confidence believers have because of His compassion.',
    scripture: 'See video for Scripture',
    featured: false,
    official: true,
    video: yt('BK_5HSWndIU'),
    watchUrl: 'https://www.youtube.com/watch?v=BK_5HSWndIU',
    audio: null,
    image: thumb('BK_5HSWndIU'),
  },
];

export const sermonCategories = ['All', 'Faith', 'Hope', 'Discipleship', 'Prayer'];

export const events = [
  {
    slug: 'glory-conference',
    title: 'Glory Conference',
    category: 'Church conferences',
    date: 'Date to be announced',
    time: 'Time to be confirmed',
    venue: 'Thogoto, Kenya — venue to be confirmed',
    image: images.celebration,
    summary:
      'A time of teaching, worship and prayer as we gather to seek God together and be encouraged in faith.',
    description: [
      'The Glory Conference is a planned gathering centred on the Word of God, worship and the presence of God. It is designed to encourage believers, strengthen families and create space for people to encounter Christ.',
      'Full programme details, speakers and registration information will be published here once confirmed by the church office.',
    ],
    highlights: [
      'Bible teaching and ministry sessions',
      'Corporate worship and prayer',
      'Fellowship with the wider church family',
      'Programme details to be announced',
    ],
  },
  {
    slug: 'worship-night',
    title: 'Worship Night',
    category: 'Worship nights',
    date: 'Date to be announced',
    time: 'Time to be confirmed',
    venue: 'Main sanctuary — Thogoto, Kenya',
    image: images.worship,
    summary:
      'An evening of music, worship and prayer, created to help the church slow down and focus on God.',
    description: [
      'Worship Night brings the church family together in song, prayer and reflection. The atmosphere is intentionally simple: hearts turned toward God, Scripture at the centre and room to respond.',
      'Dates and the worship team roster will be added when they are confirmed.',
    ],
    highlights: [
      'Praise and worship led by the worship team',
      'Prayer and ministry moments',
      'Scripture readings and reflection',
      'All are welcome — no prior registration required unless announced',
    ],
  },
  {
    slug: 'prayer-gathering',
    title: 'Community Prayer Gathering',
    category: 'Prayer gatherings',
    date: 'Date to be announced',
    time: 'Time to be confirmed',
    venue: 'Prayer room / church grounds — TBC',
    image: images.prayer,
    summary:
      'A dedicated gathering to pray for our church, families, neighbourhood and nation.',
    description: [
      'At the heart of our life together is a conviction that prayer matters. This gathering offers a structured, respectful space to bring our needs, gratitude and intercession before God.',
      'Prayer requests can be shared with the church office; details on how to submit them will be confirmed closer to the event.',
    ],
    highlights: [
      'Guided prayer and thanksgiving',
      'Intercession for the community',
      'Quiet reflection and ministry support',
      'Confidential prayer request handling',
    ],
  },
  {
    slug: 'youth-day',
    title: 'Youth Impact Day',
    category: 'Youth programmes',
    date: 'Date to be announced',
    time: 'Time to be confirmed',
    venue: 'Church grounds — Thogoto, Kenya',
    image: images.youth,
    summary:
      'A day for young people centred on faith, friendship, teaching and practical service.',
    description: [
      'Youth Impact Day is designed to give young people a space to learn, ask questions, worship and serve alongside one another. Activities are adapted to the group and resources available.',
      'Age ranges, permissions and the full programme will be shared with families once confirmed.',
    ],
    highlights: [
      'Bible teaching and discussion',
      'Games, creativity and teamwork',
      'Service activity in the community',
      'Parental consent details to be announced',
    ],
  },
  {
    slug: 'family-celebration',
    title: 'Church Family Celebration',
    category: 'Special celebrations',
    date: 'Date to be announced',
    time: 'Time to be confirmed',
    venue: 'Church grounds / fellowship hall — TBC',
    image: images.hands,
    summary:
      'A joyful celebration of God’s goodness with the whole church family.',
    description: [
      'Throughout the year the church family gathers to celebrate milestones, answered prayers and the faithfulness of God. These occasions are marked with worship, thanksgiving, food and fellowship where possible.',
      'Upcoming celebrations and any guest details will be announced in advance.',
    ],
    highlights: [
      'Thanksgiving and worship',
      'Testimonies and family activities',
      'Fellowship meal details to be confirmed',
      'Open to members and visitors',
    ],
  },
  {
    slug: 'outreach-weekend',
    title: 'Community Outreach Weekend',
    category: 'Community outreach',
    date: 'Date to be announced',
    time: 'Time to be confirmed',
    venue: 'Locations in and around Thogoto — TBC',
    image: images.outreach,
    summary:
      'A weekend of practical love, visitation and sharing the hope of Christ in our neighbourhood.',
    description: [
      'The Community Outreach Weekend is an opportunity for the church to serve beyond its walls. Teams may visit households, support local needs and spend time with people in the community.',
      'Partnership details, safety guidance and specific projects will be confirmed before the event.',
    ],
    highlights: [
      'Home and neighbourhood visitation',
      'Practical support for families in need',
      'Prayer with individuals and households',
      'Volunteer briefing provided before serving',
    ],
  },
];

export const eventCategories = [
  'All',
  'Church conferences',
  'Worship nights',
  'Prayer gatherings',
  'Youth programmes',
  'Special celebrations',
  'Community outreach',
];

export const gallery = [
  { src: images.churchGrounds, title: 'Jesus Glory Centre Ministries, Thogoto', category: 'Church grounds' },
  ...praisePhotos.map((photo) => ({ ...photo, category: 'Praise and worship' })),
  ...alabasterPhotos.map((photo) => ({ ...photo, category: 'Worship sessions' })),
  ...conferencePhotos.map((photo) => ({ ...photo, category: 'Church celebrations' })),
  ...youthPhotos.map((photo) => ({ ...photo, category: 'Youth activities' })),
  ...childrenPhotos.map((photo) => ({ ...photo, category: 'Children’s ministry' })),
  ...womenPhotos.map((photo) => ({ ...photo, category: 'Women’s ministry' })),
];

export const galleryCategories = [
  'All',
  'Church grounds',
  'Praise and worship',
  'Worship sessions',
  'Church celebrations',
  'Youth activities',
  'Children’s ministry',
  'Women’s ministry',
];

export const giving = {
  intro:
    'Giving is an act of worship and gratitude. We believe every gift — whatever its size — matters when it is given freely and with a willing heart.',
  why: [
    {
      title: 'An act of worship',
      text: 'Giving acknowledges that God is the source of every good gift and invites us to participate in His work.',
    },
    {
      title: 'It supports the church',
      text: 'Offerings help maintain the place of worship, support ministry and enable the church to serve people in need.',
    },
    {
      title: 'It fuels mission',
      text: 'Gifts make teaching, outreach, prayer and community care possible in Thogoto and beyond.',
    },
    {
      title: 'It shapes the heart',
      text: 'Scripture teaches that cheerful, willing generosity reflects God’s own character of love.',
    },
  ],
  types: [
    {
      title: 'Offerings',
      text: 'Freewill offerings given during worship or at other times as the Lord leads. There is no set amount.',
      icon: 'heart',
    },
    {
      title: 'Tithes',
      text: 'Malachi 3:10 speaks of tithing as an act of faith and obedience. We encourage giving as a personal decision before God.',
      icon: 'sparkles',
    },
    {
      title: 'Donations',
      text: 'Specific gifts for ministry needs, building projects, benevolence or outreach. Please confirm designated funds with the church office.',
      icon: 'gift',
    },
    {
      title: 'Community support',
      text: 'Contributions that help the church respond to practical needs in the neighbourhood, including food, care and visitation.',
      icon: 'users',
    },
  ],
  mpesa: {
    note: 'No official M-Pesa paybill, till number or account details have been supplied. The steps below show the format only — replace every placeholder with church-confirmed details before publishing.',
    steps: [
      { label: '1. Open M-Pesa', text: 'On your phone, open M-Pesa and select “Send money” or “Pay bill” as instructed by the church.' },
      { label: '2. Enter the paybill / till', text: 'Paybill number: TO BE SUPPLIED BY THE CHURCH OFFICE. Till number: TO BE SUPPLIED BY THE CHURCH OFFICE.' },
      { label: '3. Enter the account', text: 'Account number: TO BE SUPPLIED BY THE CHURCH OFFICE. Use the exact account reference given in the official church notice.' },
      { label: '4. Confirm the amount', text: 'Enter your amount, review the details carefully, then confirm with your M-Pesa PIN.' },
      { label: '5. Keep the receipt', text: 'Save the confirmation message. For giving enquiries or a receipt, contact the church office using the details on the Contact page.' },
    ],
  },
  scripture: '“Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.” — 2 Corinthians 9:7',
  image: images.prayer,
};

export const faqs = [
  {
    question: 'Is Jesus Glory Centre Ministries open to visitors?',
    answer:
      'Yes. Visitors are warmly welcome at our gatherings. If you would like to know what to expect or need help finding us in Thogoto, please use the contact form.',
  },
  {
    question: 'When are the Sunday services?',
    answer:
      'The confirmed service time has not been supplied for this website. The Services page shows the schedule format with times marked “to be confirmed”. Please contact the church office for the current time.',
  },
  {
    question: 'How can I join a ministry?',
    answer:
      'Browse the Our Ministries page, open the ministry that interests you and follow the “how to participate” steps. You can also send a message through the contact form.',
  },
  {
    question: 'Where can I watch or listen to messages?',
    answer:
      'The Sermons page contains a searchable library with sample teaching resources and playback controls. Official church recordings can be added in siteData.js when available.',
  },
  {
    question: 'How do I give securely?',
    answer:
      'The Giving page explains biblical giving and shows the M-Pesa instruction format. Official payment details are intentionally not published until the church supplies them.',
  },
  {
    question: 'How do I contact the church?',
    answer:
      'Visit the Contact Us page for the location map, contact form, WhatsApp link, church email and the phone number (when confirmed).',
  },
];

export const quickStats = [
  { value: '1', label: 'Church family, united in Christ' },
  { value: '6', label: 'Ministries serving all ages' },
  { value: '∞', label: 'Reasons to give thanks' },
  { value: '1', label: 'Hope that never fails' },
];
