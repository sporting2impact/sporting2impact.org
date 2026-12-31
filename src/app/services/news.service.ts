import { Injectable } from '@angular/core';

export type NewsTag = 'Upcoming Event' | 'Event Highlight' | 'New Program' | 'Team' | 'Partnership' | 'Thank You' | 'GivingTuesday' | 'Holidays' | 'Volunteer';

/** A paragraph, a paragraph with a bold opening phrase, or a list of "Term: description" items. */
export type NewsBlock =
  | string
  | { lead: string; text: string }
  | { list: { term: string; text: string }[] };

export interface NewsPost {
  id: number;  // next number after the highest; newest post has the highest id
  slug: string;  // short, lowercase, hyphenated; used in the link /news#slug
  date: string;  // publish date, "YYYY-MM-DD"
  tag: NewsTag;
  title: string;
  summary: string;  // one or two sentences, shown on the home page
  body: NewsBlock[];
  link?: { label: string; url: string };  // "/events", "https://...", or "mailto:..."
  images?: { src: string; alt: string; logo?: boolean }[];  // only photos everyone in them agreed to; logo: true shows a logo/banner at a modest size
}

@Injectable({
  providedIn: 'root'
})
export class NewsService {

  // Newest first. Before posting about a named person or partner, get their OK.
  private posts: NewsPost[] = [
    {
      id: 16,
      slug: 'new-programs-2027',
      date: '2026-12-31',
      tag: 'New Program',
      title: 'New in 2027: Pickleball, Cricket, Throwball and Soccer',
      summary: 'We\'re expanding our programs in 2027 with four new sports. Tell us if you\'d like to play, coach or volunteer.',
      body: [
        'We\'re expanding our programs in 2027! These sports are joining our lineup:',
        { list: [
          { term: 'Pickleball', text: 'an easy-to-learn paddle sport that players of different ages can enjoy together.' },
          { term: 'Cricket', text: 'a bat-and-ball team game loved around the world.' },
          { term: 'Throwball', text: 'a fast-paced team net game, similar to volleyball, where the ball is caught and thrown over the net.' },
          { term: 'Soccer', text: 'friendly, inclusive games for building skills and teamwork.' },
        ] },
        'Mixed Fitness, which we announced in November, is on the way too. Dates and locations will be posted on our Events page as sessions are scheduled.',
        { lead: 'Want to help us get started?', text: 'We\'d love to hear from players, coaches, volunteers and anyone who knows a good ' +
          'court or field. Email events@sporting2impact.org and tell us which sport interests you.' },
      ],
      link: { label: 'Email us about 2027 programs', url: 'mailto:events@sporting2impact.org?subject=2027%20programs' },
    },
    {
      id: 15,
      slug: 'welcome-hansini-antham',
      date: '2026-12-31',
      tag: 'Team',
      title: 'Welcome Hansini Antham to our Youth Advisor Board!',
      summary: 'Hansini joins our Youth Advisor Board as Assistant Social Media Coordinator, helping more neighbors hear about our events.',
      body: [
        'Please join us in welcoming Hansini Antham, the newest member of our Youth Advisor Board! She answered our call for student volunteers.',
        'As Assistant Social Media Coordinator, Hansini will help share our upcoming events and updates online, so more ' +
          'people across our community can find a class, a walk or a game to join.',
        'Our Youth Advisor Board gives students a voice in how Sporting2Impact grows. Welcome to the team, Hansini!',
      ],
      link: { label: 'Meet our team', url: '/team' },
    },
    {
      id: 14,
      slug: 'join-youth-advisor-board',
      date: '2026-12-30',
      tag: 'Volunteer',
      title: 'Youth Advisor Board volunteer role (now filled)',
      summary: 'This role has been filled. Thank you to everyone who shared it! You can still volunteer with us in other ways.',
      body: [
        { lead: 'Update, December 31:', text: 'this role has been filled, and we\'re no longer taking applications. Thank you to everyone who shared it!' },
        'Many neighbors would come to a free class or walk if they knew about it. We looked for a Maryland high school ' +
          'student to join our Youth Advisor Board and help them find us.',
        { lead: 'What the role involves:', text: 'create posts for upcoming events, share recaps, suggest ways to reach more students ' +
          'and families, join board meetings, and help at events when you can. An adult on our team reviews posts before they go live.' },
        { list: [
          { term: 'Who', text: 'Current high school students in Maryland. No experience needed.' },
          { term: 'Time', text: '2 to 4 hours a week, flexible around school, for at least one year.' },
          { term: 'Where', text: 'Remote, with optional in-person events in and around Ellicott City.' },
          { term: 'What you\'ll gain', text: 'Volunteer service hours, experience in social media and event planning, and a voice in how we grow.' },
        ] },
        'Want to help in another way? See our Join Us page for more ways to volunteer.',
      ],
      link: { label: 'See ways to volunteer', url: '/joinus' },
    },
    {
      id: 13,
      slug: 'happy-holidays-year-end-2026',
      date: '2026-12-25',
      tag: 'Holidays',
      title: 'Happy Holidays and Merry Christmas from Sporting2Impact! 🎄',
      summary: 'Thank you for a wonderful 2026. Give the gift of fitness with a tax-deductible year-end gift by December 31.',
      body: [
        'Happy Holidays and Merry Christmas from all of us at Sporting2Impact! 🔔❄️',
        'Thank you for walking, dancing, stretching and playing with us this year. In 2026 we held 57 community events, ' +
          'from Wellness Walks, Zumba, Pilates and yoga to chess, BollyX and our first badminton tournaments, all led by ' +
          'volunteer instructors who make sports and fitness accessible to everyone across Maryland.',
        { lead: 'Give the gift of fitness. 🎁', text: 'A year-end gift helps us bring more people together through movement ' +
          'in 2027. Sporting2Impact is a 501(c)(3) nonprofit (EIN 33-4148206), so your donation is tax-deductible to the ' +
          'extent allowed by law. Give by December 31 for it to count toward your 2026 taxes.' },
        "Can't give right now? Sharing this post or bringing a friend to one of our events helps too. " +
          'Wishing you and your loved ones a joyful holiday season and a healthy New Year!',
      ],
      link: { label: 'Donate before December 31', url: 'https://www.zeffy.com/en-US/donation-form/donate-to-keep-community-healthy' },
      images: [
        { src: '/assets/news/2026-holidays-year-end.jpg', alt: 'Happy Holidays and Merry Christmas from Sporting2Impact: give the gift of fitness with a tax-deductible gift by December 31. Sporting2Impact logo with a bell and a gift.' },
      ],
    },
    {
      id: 12,
      slug: 'chess-tournament-recap-dec-12',
      date: '2026-12-12',
      tag: 'Event Highlight',
      title: 'Friendly Chess Tournament: 32 young players, plenty of great games',
      summary: '32 elementary, middle and high school students competed in our Friendly Blitz Chess Tournament at Miller Branch Library in Ellicott City on December 12.',
      body: [
        'On Saturday, December 12, 32 elementary, middle and high school students took part in our Friendly Chess Tournament ' +
          'at Miller Branch Library in Ellicott City. Players competed in 5+0 blitz games across three sections, with medals and ' +
          'trophies awarded.',
        'Congratulations to every player who sat down at the board, and thank you to the parents and families who came out to ' +
          'support them. We loved seeing so much focus and sportsmanship in the room! ♟️',
        'Stay tuned for our next chess event.',
      ],
      link: { label: 'See upcoming events', url: '/events' },
    },
    {
      id: 11,
      slug: 'friendly-chess-tournament-dec-12',
      date: '2026-12-12',
      tag: 'Upcoming Event',
      title: "Friendly Chess Tournament: Saturday, December 12 at Miller Branch Library",
      summary: "Sporting2Impact will host a non USCF rated 5+0 blitz chess tournament for elementary, middle and high school students on Saturday, December 12, at 3:30 PM at Miller Branch Library in Ellicott City. There is no entry fee.",
      body: [
        "Sporting2Impact will host a Friendly Chess Tournament on Saturday, December 12, 2026, in the Patapsco/Avalon Room " +
          "at Miller Branch Library, Ellicott City, MD. Elementary, middle and high school students of all skill levels are invited to compete.",
        { lead: "Tournament details", text: "" },
        { list: [
          { term: "Start time", text: "3:30 PM." },
          { term: "Sections", text: "Elementary School, Middle School and High School." },
          { term: "Time control", text: "5+0 blitz (5 minutes per player for the entire game, no increment)." },
          { term: "Rating", text: "Non USCF rated." },
          { term: "Entry fee", text: "None. Registration is walk-in, on site." },
          { term: "Awards", text: "Medals and trophies." },
          { term: "Equipment", text: "Players must bring a chess clock or a phone with a chess clock app." },
        ] },
        { lead: "Fair play rules", text: "" },
        { list: [
          { term: "Touch-move", text: "A player who touches a piece must move it." },
          { term: "Clock", text: "Players must move and press the clock with the same hand." },
          { term: "Outside assistance", text: "Chess engines, apps, books and advice from others are not permitted during a game. " +
            "Phones may be used only as a clock." },
          { term: "Sportsmanship", text: "Players shake hands before and after each game and keep noise to a minimum in the playing area." },
          { term: "Disputes", text: "Stop the clock and call the tournament director. The director's decision is final." },
        ] },
        "Questions may be sent to events@sporting2impact.org. We look forward to seeing you at the board! ♟️",
      ],
      link: { label: "See event details", url: "/events" },
      images: [
        { src: "/assets/news/2026-12-12-chess-tournament-flyer.jpg", alt: "Flyer for the Sporting2Impact Friendly Chess Tournament on Saturday, December 12, 2026, at 3:30 PM at Miller Branch Library, Ellicott City" },
      ],
    },
    {
      id: 10,
      slug: 'badminton-tournaments-recap-2026',
      date: '2026-12-09',
      tag: 'Event Highlight',
      title: 'Our first badminton tournaments: a weekend of great games with Loch Raven Badminton Club',
      summary: 'Sporting2Impact and Loch Raven Badminton Club hosted our first Junior and Adult badminton tournaments in Parkville on December 5 and 6.',
      body: [
        'On December 5 and 6, Sporting2Impact and Loch Raven Badminton Club (LRBC) hosted our first badminton tournaments ' +
          'at NERCC in Parkville: a Junior Tournament on Saturday and an Adult Friendly Tournament on Sunday.',
        { lead: 'A special thank you to Suchay,', text: 'who built the tournament software we used and generously let us use it ' +
          'at no cost. It handled everything from seeding and match scheduling to live scores and court assignments, and its ' +
          'public website let players and families follow the action in near real time. His experience from tournaments such ' +
          'as the Red Cross charity tournament and the Howard County tournament helped the whole weekend run smoothly.' },
        'Thank you to Loch Raven Badminton Club for partnering with us, and congratulations to every player, junior and adult, ' +
          'who stepped on the court! 🏸',
      ],
      link: { label: 'See upcoming events', url: '/events' },
      images: [
        { src: '/assets/news/badminton-lrbc-sporting2impact.jpg', alt: 'Loch Raven Badminton Club and Sporting2Impact logos side by side', logo: true },
      ],
    },
    {
      id: 9,
      slug: 'dec-2-zumba-sparksoft',
      date: '2026-12-06',
      tag: 'Event Highlight',
      title: 'Zumba at Sparksoft: thank you for having us!',
      summary: 'Sparksoft employees took a break from their workday for a free Zumba session with Sporting2Impact at Sparksoft\'s Innovation Center in Columbia.',
      body: [
        'On Tuesday, December 2, Sparksoft employees took a break from their workday for a free Zumba session ' +
          'at Sparksoft\'s Innovation Center in Columbia, led by our instructor Githanjali Stalin.',
        'Thank you to Sparksoft for welcoming us and for making wellness part of the workday, and thank you, ' +
          'Githanjali, for bringing the energy. We had a blast!',
        'Interested in a session at your workplace? Email us and let\'s get your team moving.',
      ],
      link: { label: 'Email us', url: 'mailto:events@sporting2impact.org?subject=Workplace%20session' },
    },
    {
      id: 8,
      slug: 'givingtuesday-2026',
      date: '2026-11-30',
      tag: 'GivingTuesday',
      title: 'This GivingTuesday, help us raise $2,000 for community fitness',
      summary: 'Tuesday, December 1 is GivingTuesday. Help us raise $2,000 to keep sports and fitness accessible to everyone across Maryland.',
      body: [
        "Tuesday, December 1 is GivingTuesday, a global day of giving, and we're hoping you'll join us.",
        'This year, Sporting2Impact has held 49 community sessions, from Wellness Walks and Zumba to yoga, Pilates, ' +
          'BollyX and chess, and our first badminton tournaments are coming up this weekend. Our instructors are volunteers, ' +
          'and our goal is simple: make sports and fitness accessible to everyone across Maryland.',
        { lead: 'Our goal: $2,000.', text: 'Every donation, large or small, helps us bring more people together through ' +
          'movement in 2027.' },
        "Can't give right now? Sharing this post or bringing a friend to one of our events helps too. Thank you!",
      ],
      link: { label: 'Donate on GivingTuesday', url: 'https://www.zeffy.com/en-US/donation-form/donate-to-keep-community-healthy' },
      images: [
        { src: '/assets/news/2026-givingtuesday.jpg', alt: 'GivingTuesday, December 1: help us raise $2,000 for community fitness. Donate at sporting2impact.org. Sporting2Impact logo.' },
      ],
    },
    {
      id: 7,
      slug: 'thanksgiving-thank-you-2026',
      date: '2026-11-26',
      tag: 'Thank You',
      title: 'Happy Thanksgiving: thank you to our volunteer instructors and donors',
      summary: 'This Thanksgiving, we\'re grateful for our volunteer instructors, our Youth Advisor Board, and the donors and partners who support our community.',
      body: [
        'This Thanksgiving, we\'re grateful for the people who make Sporting2Impact possible.',
        { lead: 'To our instructors:', text: 'every yoga, Pilates, Zumba and BollyX session we offer is led by volunteers ' +
          'who generously give their time, energy and expertise, so that fitness stays open to everyone in our community. ' +
          'Thank you for showing up, week after week, and for making our community healthier and happier.' },
        { lead: 'To our Youth Advisor Board:', text: 'thank you for the energy, ideas and hard work you bring, from ' +
          'outreach and social media to planning and running our events. You help shape what Sporting2Impact becomes.' },
        { lead: 'To our donors:', text: 'thank you for believing in what we do. Every donation, large or small, helps us ' +
          'keep bringing people together through movement across Maryland.' },
        { lead: 'To our partners and community:', text: 'thank you to The Hub in Catonsville, Loch Raven Badminton Club, ' +
          'and everyone who has joined us at an event, for being part of this community. We couldn\'t do it without you!' },
        'Happy Thanksgiving from all of us at Sporting2Impact. 💙',
      ],
      link: { label: 'Meet our instructors', url: '/team' },
      images: [
        { src: '/assets/news/2026-thanksgiving.jpg', alt: 'Happy Thanksgiving! Thank you to our volunteer instructors, donors, partners and community. Sporting2Impact logo with autumn leaves.' },
      ],
    },
    {
      id: 6,
      slug: 'junior-badminton-tournament-dec-5',
      date: '2026-11-18',
      tag: 'Upcoming Event',
      title: 'Junior Badminton Tournament on December 5, with Loch Raven Badminton Club',
      summary: 'Sporting2Impact and Loch Raven Badminton Club are hosting a Junior Badminton Tournament on Saturday, December 5 in Parkville.',
      body: [
        'Calling all junior badminton players! Sporting2Impact has teamed up with Loch Raven Badminton Club (LRBC) ' +
          'to host a Junior Badminton Tournament on Saturday, December 5, starting at 8:30 AM. ' +
          'Badminton is the newest addition to our activities, and this weekend of tournaments is our first!',
        { list: [
          { term: 'When', text: 'Saturday, December 5, 8:30 AM to 7:30 PM' },
          { term: 'Where', text: 'NERCC, 7501 Oakleigh Rd, Parkville, MD 21234' },
          { term: 'Register by', text: 'Tuesday, December 1 at 11:59 PM' },
        ] },
        'Sign up using the link below.',
      ],
      link: { label: 'Register for the Junior Tournament', url: 'https://form.jotform.com/263135599431159' },
      images: [
        { src: '/assets/news/badminton-lrbc-sporting2impact.jpg', alt: 'Loch Raven Badminton Club and Sporting2Impact logos side by side', logo: true },
      ],
    },
    {
      id: 5,
      slug: 'adult-badminton-tournament-dec-6',
      date: '2026-11-18',
      tag: 'Upcoming Event',
      title: 'Adult Friendly Badminton Tournament on December 6, with Loch Raven Badminton Club',
      summary: 'Grab a racket! Our Adult Friendly Badminton Tournament with Loch Raven Badminton Club is on Sunday, December 6 in Parkville.',
      body: [
        'The day after the juniors take the court, it\'s the adults\' turn! Sporting2Impact and Loch Raven Badminton Club (LRBC) ' +
          'are hosting an Adult Friendly Badminton Tournament on Sunday, December 6, starting at 8:30 AM.',
        { list: [
          { term: 'When', text: 'Sunday, December 6, 8:30 AM to 7:30 PM' },
          { term: 'Where', text: 'NERCC, 7501 Oakleigh Rd, Parkville, MD 21234' },
          { term: 'Register by', text: 'Tuesday, December 1 at 11:59 PM' },
        ] },
        'Sign up using the link below.',
      ],
      link: { label: 'Register for the Adult Tournament', url: 'https://form.jotform.com/263195784308164' },
      images: [
        { src: '/assets/news/badminton-lrbc-sporting2impact.jpg', alt: 'Loch Raven Badminton Club and Sporting2Impact logos side by side', logo: true },
      ],
    },
    {
      id: 4,
      slug: 'nov-14-zumba-the-hub',
      date: '2026-11-15',
      tag: 'Event Highlight',
      title: '11 dancers bring the energy to Zumba at The Hub',
      summary: '11 participants joined our free Zumba session at The Hub in Catonsville on November 14.',
      body: [
        'On Saturday, November 14, 11 participants danced through a free Zumba session at The Hub in Catonsville. ' +
          'Thank you to everyone who came out, and to The Hub for hosting us!',
        'Our Zumba sessions are free and open to all ages and fitness levels. Watch our events page for the next one.',
      ],
      link: { label: 'See upcoming events', url: '/events' },
      images: [
        { src: '/assets/news/2026-11-14-zumba-the-hub.jpg', alt: 'Zumba participants posing together in front of the neon-lit wall at The Hub in Catonsville' },
      ],
    },
    {
      id: 3,
      slug: 'new-programs-mixed-fitness-throwball-soccer',
      date: '2026-11-08',
      tag: 'New Program',
      title: 'Coming soon: Mixed Fitness, Throwball and Soccer',
      summary: "We're growing! Three new programs are on the way.",
      body: [
        "We're growing! Sporting2Impact is working to add three new programs to our lineup:",
        {
          list: [
            { term: 'Mixed Fitness', text: 'varied workouts that combine strength, cardio and mobility.' },
            { term: 'Throwball', text: 'a fast-paced team net game, similar to volleyball, where the ball is caught and thrown over the net.' },
            { term: 'Soccer', text: 'friendly, inclusive games for building skills and teamwork.' },
          ],
        },
        'As with all our programs, the goal is to make sports and fitness accessible to everyone across Maryland. ' +
          "Interested in joining, coaching or volunteering? Email us and we'll keep you posted as sessions are scheduled.",
      ],
      link: { label: 'Email us', url: 'mailto:events@sporting2impact.org?subject=New%20programs' },
    },
    {
      id: 2,
      slug: 'nov-7-zumba-catonsville-and-trolley-line-walk',
      date: '2026-11-08',
      tag: 'Event Highlight',
      title: 'A double day of movement: Zumba in Catonsville and a walk in Old Ellicott City',
      summary: '10 participants danced at The Hub in Catonsville and 18 walkers took on the Trolley Line #9 Trail.',
      body: [
        'November 7 was a double day of movement. At noon, 10 participants danced through a free Zumba session ' +
          'at The Hub in Catonsville. That afternoon, 18 walkers joined our Wellness Walk on the Trolley Line #9 ' +
          'Trail in Old Ellicott City.',
        'Missed it? Our next free Zumba session at The Hub is Saturday, November 14 at 2:00 PM.',
      ],
      link: { label: 'Register for Nov 14 Zumba', url: 'https://www.zeffy.com/en-US/ticketing/free-zumba-session-nov--14' },
    },
    {
      id: 1,
      slug: 'halloween-walk-centennial-park',
      date: '2026-11-08',
      tag: 'Event Highlight',
      title: '17 walkers kick off November at our Halloween Walk',
      summary: '17 community members joined our Halloween Walk on the Centennial Park Lake Trail.',
      body: [
        'On Sunday, November 1, 17 community members joined us on the Centennial Park Lake Trail in Ellicott City ' +
          'for our Halloween Walk. It was a fun way to start the month moving together.',
        'Our Wellness Walks are free, open to all ages and fitness levels, and no registration is needed.',
      ],
      link: { label: 'See upcoming events', url: '/events' },
    },
  ];

  getPosts() {
    return [...this.posts].sort((a, b) => b.date.localeCompare(a.date) || b.id - a.id);
  }

  getLatest(count = 3) {
    return this.getPosts().slice(0, count);
  }
}
