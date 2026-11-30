export const prompts = [
 ['A dinosaur with a pearl earring', 'Pearls, teeth, and a dignified glance.'],
 ['The last train to the moon', 'A station clock, a small suitcase, and impossible tracks.'],
 ['A goose steals the royal crown', 'A velvet cushion and a getaway that is going badly.'],
 ['The librarian of the deep sea', 'Borrowed books, dim light, and an unexpected reader.'],
 ['A greenhouse on a snowmobile', 'Condensation, wildflowers, and a trail across the ice.'],
 ['Ramen at the end of the universe', 'Something steamy and something further away than the stars.'],
 ['The duchess and her mechanical cat', 'A formal pose, gears, and one scratched chair.'],
 ['A teacup sailing through a storm', 'A tiny captain and weather bigger than the boat.'],
 ['The tree that forgot autumn', 'Copper leaves everywhere except in one corner.'],
 ['A sleepy ghost runs a laundromat', 'Socks, a turning drum, and a lone coin.'],
 ['The fox who borrowed the sun', 'An empty sky and something warm under a coat.'],
 ['A whale at the midnight bus stop', 'A timetable, puddles, and an unlikely passenger.'],
 ['The glum wizard’s birthday picnic', 'Cake, candles, and a spell that got out of hand.'],
 ['A bakery inside a volcano', 'Oven mitts and something rising in the heat.'],
 ['The moon applies for a day job', 'A desk, a window, and an awkward interview.'],
 ['A bicycle race under the ocean', 'Bubbles, fins, and a very soggy finish line.'],
 ['A violin concert in a rain gutter', 'An audience of small things under an enormous sky.'],
 ['The haunted jukebox at a beach wedding', 'Salt air, flowers, and a record playing by itself.'],
 ['A penguin paints the desert', 'A sunhat, a paintbox, and a melting ice cube.'],
 ['The gardener who grew a staircase', 'Pots, leaves, and steps leading somewhere surprising.'],
 ['A sandwich runs for mayor', 'A campaign poster, a crowd, and suspicious crumbs.'],
 ['Dogs discover a secret museum', 'A pawprint, a velvet rope, and an oversized portrait.'],
 ['An umbrella collects the stars', 'Midnight, a handle, and a pocketful of light.'],
 ['A lighthouse full of jellyfish', 'Beams, drifting bells, and stairs made for humans.'],
]
export const palette = ['#231a29','#9d2e57','#e05347','#ef9b3a','#e2be44','#69965b','#17867c','#3069a3','#6b50a2','#e8afc2','#8b5439','#fff4de']
export function tiles(count) {
  const rows = Math.floor(Math.sqrt(count)), items = []
  for (let y=0;y<rows;y++) {
    const columns = Math.floor(count / rows) + (y < count % rows ? 1 : 0)
    for (let x=0;x<columns;x++) items.push({ x:x/columns, y:y/rows, w:1/columns, h:1/rows })
  }
  return items
}
