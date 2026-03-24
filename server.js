import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

const markets = [
  {
    id: 1,
    name: 'Lantern Row Bazaar',
    city: 'Seoul',
    neighborhood: 'Euljiro Alley District',
    description: 'A maze of glowing stalls with smoky skewers, vinyl DJ sets, and tiny dessert counters tucked between neon signs.',
    signatureDish: 'Gochujang short rib skewers',
    closingHour: 24,
    averageDishPrice: 11,
    vibeScore: 9.4,
    vibeLabel: 'Electric',
  },
  {
    id: 2,
    name: 'Midnight Spice Arcade',
    city: 'Bangkok',
    neighborhood: 'Talat Noi Riverside',
    description: 'Steam, citrus, and live percussion spill through this riverside strip where every corner smells like something worth chasing.',
    signatureDish: 'Charred lemongrass noodles',
    closingHour: 23,
    averageDishPrice: 8,
    vibeScore: 9.1,
    vibeLabel: 'Lively',
  },
  {
    id: 3,
    name: 'Moonlit Mercado',
    city: 'Mexico City',
    neighborhood: 'Roma Norte Courtyard',
    description: 'An artsy courtyard market with mezcal tastings, blue-corn tacos, and a soundtrack that drifts from jazz to cumbia.',
    signatureDish: 'Blue-corn birria tacos',
    closingHour: 22,
    averageDishPrice: 10,
    vibeScore: 8.8,
    vibeLabel: 'Soulful',
  },
  {
    id: 4,
    name: 'Harbor Glow Market',
    city: 'Lisbon',
    neighborhood: 'Cais do Sodré Pier',
    description: 'Sea breeze, grilled sardines, and tiled pop-up bars make this waterfront market feel cinematic after dark.',
    signatureDish: 'Piri-piri butter prawns',
    closingHour: 23,
    averageDishPrice: 13,
    vibeScore: 8.9,
    vibeLabel: 'Breezy',
  },
  {
    id: 5,
    name: 'Velvet Alley Eats',
    city: 'Tokyo',
    neighborhood: 'Shimokitazawa Backstreets',
    description: 'A compact run of indie food carts and standing bars where handmade gyoza meets late-night synth-pop.',
    signatureDish: 'Yuzu pepper gyoza',
    closingHour: 25,
    averageDishPrice: 9,
    vibeScore: 9.3,
    vibeLabel: 'Dreamy',
  },
  {
    id: 6,
    name: 'Starlight Souk',
    city: 'Marrakech',
    neighborhood: 'Medina Lantern Court',
    description: 'Warm spice clouds, brass lamps, and rooftop tea corners turn this market into a slow-burning sensory overload.',
    signatureDish: 'Saffron lamb msemen',
    closingHour: 24,
    averageDishPrice: 12,
    vibeScore: 9,
    vibeLabel: 'Immersive',
  },
];

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/markets', (req, res) => {
  res.json(markets);
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

app.listen(process.env.PORT || 3001, () => {
  console.log('Server listening');
});
