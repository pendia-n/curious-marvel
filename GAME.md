# Curious Marvel

A free Balagan painting game with two modes. In gallery rooms, 4–32 people each paint a hidden tile, reveal the collage together, and vote for another artist. A host shares the room URL and starts a 45-second drawing round; the reveal and vote phases each last 30 seconds. Rooms and voting use Cloudflare Durable Objects.

In solo Human vs Machine, the player paints one quarter while procedural code paints the other three. Each round randomly selects from 50 original prompts or 50 simplified studies of famous works. The finished four-tile painting can be downloaded as a PNG. The machine artwork is generated in the browser from code; no image model or remote image assets are used. There are no token charges or rewards.

Run `wrangler dev` in this directory. Production is https://curious-marvel.balagan.live/.
