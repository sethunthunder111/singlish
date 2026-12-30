# singlish

Type Sinhala with English letters: `mama gedhara yanavaa` becomes මම ගෙදර යනවා.
A small TypeScript take on [Easy Sinhala Unicode](https://www.easysinhalaunicode.com/), written from scratch from how that site behaves.

## Run it

You need [Bun](https://bun.sh).

```sh
bun install
bun dev        # the page, on http://localhost:3000, reloads as you edit
bun test
bun check      # types
bun run build  # a static site in dist/
```

## Use it in code

`src/convert.ts` is the whole converter: one pure function with no dependencies. Copy that one file into any project.

```ts
import { convert } from "./convert.ts";
convert("kohomadha?"); // කොහොමද?
```

While `bun dev` is running there is also an endpoint, shaped like the original's:

```sh
curl http://localhost:3000/api/convert -d "data=kohomadha"
```

## Where things are

- `src/convert.ts`: the key tables, then the code that builds syllables. To change what a key types, edit a table.
- `src/app.ts`, `src/style.css`, `index.html`: the page.
- `src/server.ts`: the dev server and the endpoint.
- `test/original.txt`: what the original site gave for the same input, which the tests compare against.

## Typing

- Consonants are silent until a vowel follows: `k` ක්, `ka` ක, `kaa` කා.
- Capitals are usually the stronger sound: `tha` ත, `Tha` ථ, `na` න, `Na` ණ.
- `\n` ං, `\ga` ඟ, `\dha` ඳ, `\da` ඬ, `Ba` ඹ.
- `k+ra` ක්‍ර, `k+ru` කෘ, `kY` ක්‍ය, `k*Sha` ක්‍ෂ, `ka@ma` කර්‍ම.
- A lone backslash splits letters that would combine: `tha` ත, `t\ha` ට්හ.
- Ctrl+E switches to English and back. In the text that is `<-- like this -->`.
- Quotes become curly: `'` and `"` open, `` ` `` and `~` close.

## Different from the original on purpose

The original gives broken text for a few combinations, so these are fixed: `k+r`, `k+rai`, `k+rau`, and `Y` followed by `aa`, `i`, `ii`, `ae`, `aee`, `ai` or `au`. The tests list each one.
