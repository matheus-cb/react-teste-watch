/**
 * MOCK DATA — Todas as 12 combinações de layout × domain
 *
 * Para ATIVAR o mock:
 *   Em src/config/env.ts → alterar useMock: false → useMock: true
 *   Acessar a aba "Mock" no drawer do app
 *
 * Para DESATIVAR:
 *   Em src/config/env.ts → alterar useMock: true → useMock: false
 *   A aba "Mock" some automaticamente
 *
 * Combinações cobertas:
 *   Banner:   Content | Collection | Team | News
 *   Carousel: Content | Collection | Team | News
 *   List:     Content | Collection | Team | News
 *   Empty shelf
 */

import { Shelf } from './types';

const UNSPLASH = {
  soccer:     'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=800',
  basketball: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800',
  f1:         'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
  stadium:    'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
  athlete1:   'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=800',
  athlete2:   'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=800',
  athlete3:   'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800',
  team1:      'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800',
  team2:      'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800',
  news1:      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800',
  news2:      'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800',
  news3:      'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=800',
};

export const MOCK_PAGE_4: Shelf[] = [
  // 1. Banner + Content
  {
    id: 401,
    position: 0,
    title: 'Banner Content',
    subtitle: 'Banner + Content combination',
    layout: 'Banner',
    items: [
      { id: 4001, title: 'Champions League Final', subtitle: 'LIVE · Real Madrid vs Man City', image_url: UNSPLASH.stadium, domain: 'Content' },
      { id: 4002, title: 'World Cup Qualifier', subtitle: 'Brazil vs Argentina', image_url: UNSPLASH.soccer, domain: 'Content' },
    ],
  },
  // 2. Banner + Collection
  {
    id: 402,
    position: 1,
    title: 'Banner Collection',
    subtitle: 'Banner + Collection combination',
    layout: 'Banner',
    items: [
      { id: 4003, title: 'Best Goals of 2025', subtitle: 'Top 10 moments', image_url: UNSPLASH.athlete1, domain: 'Collection' },
      { id: 4004, title: 'Season Highlights', subtitle: 'Watch the best plays', image_url: UNSPLASH.athlete2, domain: 'Collection' },
    ],
  },
  // 3. Banner + Team
  {
    id: 403,
    position: 2,
    title: 'Banner Team',
    subtitle: 'Banner + Team combination',
    layout: 'Banner',
    items: [
      { id: 4005, title: 'Real Madrid CF', subtitle: 'La Liga Champions', image_url: UNSPLASH.team1, domain: 'Team' },
      { id: 4006, title: 'FC Barcelona', subtitle: 'El Clásico rivals', image_url: UNSPLASH.team2, domain: 'Team' },
    ],
  },
  // 4. Banner + News
  {
    id: 404,
    position: 3,
    title: 'Banner News',
    subtitle: 'Banner + News combination',
    layout: 'Banner',
    items: [
      { id: 4007, title: 'Transfer Window Opens', subtitle: 'Major moves expected', image_url: UNSPLASH.news1, domain: 'News' },
      { id: 4008, title: 'Injury Update: Star Player', subtitle: 'Expected to return next week', image_url: UNSPLASH.news2, domain: 'News' },
    ],
  },
  // 5. Carousel + Content
  {
    id: 405,
    position: 4,
    title: 'Carousel Content',
    subtitle: 'Carousel + Content combination',
    layout: 'Carousel',
    items: [
      { id: 4009, title: 'Premier League · Week 28', subtitle: 'Arsenal vs Chelsea', image_url: UNSPLASH.soccer, domain: 'Content' },
      { id: 4010, title: 'NBA Playoffs · Game 3', subtitle: 'LIVE · Lakers vs Celtics', image_url: UNSPLASH.basketball, domain: 'Content' },
      { id: 4011, title: 'Monaco Grand Prix', subtitle: 'Race Highlights', image_url: UNSPLASH.f1, domain: 'Content' },
      { id: 4012, title: 'Copa América Final', subtitle: 'Brazil vs Argentina', image_url: UNSPLASH.stadium, domain: 'Content' },
    ],
  },
  // 6. Carousel + Collection
  {
    id: 406,
    position: 5,
    title: 'Carousel Collection',
    subtitle: 'Carousel + Collection combination',
    layout: 'Carousel',
    items: [
      { id: 4013, title: 'Top 10 Dunks', subtitle: 'NBA Season 2025', image_url: UNSPLASH.basketball, domain: 'Collection' },
      { id: 4014, title: 'Best Saves', subtitle: 'Premier League 2025', image_url: UNSPLASH.soccer, domain: 'Collection' },
      { id: 4015, title: 'Fastest Laps', subtitle: 'F1 Season Review', image_url: UNSPLASH.f1, domain: 'Collection' },
    ],
  },
  // 7. Carousel + Team
  {
    id: 407,
    position: 6,
    title: 'Carousel Team',
    subtitle: 'Carousel + Team combination',
    layout: 'Carousel',
    items: [
      { id: 4016, title: 'Los Angeles Lakers', subtitle: 'Western Conference', image_url: UNSPLASH.team1, domain: 'Team' },
      { id: 4017, title: 'Boston Celtics', subtitle: 'Eastern Conference', image_url: UNSPLASH.team2, domain: 'Team' },
      { id: 4018, title: 'Golden State Warriors', subtitle: 'Western Conference', image_url: UNSPLASH.athlete1, domain: 'Team' },
      { id: 4019, title: 'Miami Heat', subtitle: 'Eastern Conference', image_url: UNSPLASH.athlete2, domain: 'Team' },
    ],
  },
  // 8. Carousel + News
  {
    id: 408,
    position: 7,
    title: 'Carousel News',
    subtitle: 'Carousel + News combination',
    layout: 'Carousel',
    items: [
      { id: 4020, title: 'Messi Signs New Deal', subtitle: 'August 14, 2025', image_url: UNSPLASH.news1, domain: 'News' },
      { id: 4021, title: 'Verstappen Extends Lead', subtitle: 'August 14, 2025', image_url: UNSPLASH.news2, domain: 'News' },
      { id: 4022, title: 'LeBron Breaks Record', subtitle: 'August 14, 2025', image_url: UNSPLASH.news3, domain: 'News' },
    ],
  },
  // 9. List + Content
  {
    id: 409,
    position: 8,
    title: 'List Content',
    subtitle: 'List + Content combination',
    layout: 'List',
    items: [
      { id: 4023, title: 'Champions League Final', subtitle: 'LIVE · Real Madrid vs Man City', image_url: UNSPLASH.stadium, domain: 'Content' },
      { id: 4024, title: 'NBA Playoffs Game 7', subtitle: 'Tonight · 21:00', image_url: UNSPLASH.basketball, domain: 'Content' },
      { id: 4025, title: 'Monaco Grand Prix', subtitle: 'Race Highlights', image_url: UNSPLASH.f1, domain: 'Content' },
    ],
  },
  // 10. List + Collection
  {
    id: 410,
    position: 9,
    title: 'List Collection',
    subtitle: 'List + Collection combination',
    layout: 'List',
    items: [
      { id: 4026, title: 'Erling Haaland', subtitle: 'The machine that never stops scoring', image_url: UNSPLASH.athlete1, domain: 'Collection' },
      { id: 4027, title: 'Kylian Mbappé', subtitle: 'Chasing history at the Bernabéu', image_url: UNSPLASH.athlete2, domain: 'Collection' },
      { id: 4028, title: 'Vinicius Jr.', subtitle: 'Dribbling his way to the Ballon d\'Or', image_url: UNSPLASH.athlete3, domain: 'Collection' },
    ],
  },
  // 11. List + Team
  {
    id: 411,
    position: 10,
    title: 'List Team',
    subtitle: 'List + Team combination',
    layout: 'List',
    items: [
      { id: 4029, title: 'Red Bull Racing', subtitle: 'Constructors Championship', image_url: UNSPLASH.team1, domain: 'Team' },
      { id: 4030, title: 'Ferrari', subtitle: 'Scuderia Ferrari', image_url: UNSPLASH.team2, domain: 'Team' },
      { id: 4031, title: 'Mercedes AMG', subtitle: 'Silver Arrows', image_url: UNSPLASH.athlete1, domain: 'Team' },
    ],
  },
  // 12. List + News
  {
    id: 412,
    position: 11,
    title: 'List News',
    subtitle: 'List + News combination',
    layout: 'List',
    items: [
      { id: 4032, title: 'Transfer Window: Top 10 Moves', subtitle: 'August 24, 2025', image_url: UNSPLASH.news1, domain: 'News' },
      { id: 4033, title: 'Season Preview: Who Will Win?', subtitle: 'August 14, 2025', image_url: UNSPLASH.news2, domain: 'News' },
      { id: 4034, title: 'Rising Stars to Watch in 2025', subtitle: 'August 14, 2025', image_url: UNSPLASH.news3, domain: 'News' },
    ],
  },
  // 13. Empty Shelf
  {
    id: 413,
    position: 12,
    title: 'Coming Soon',
    subtitle: 'New content arriving soon',
    layout: 'Carousel',
    items: [],
  },
];
