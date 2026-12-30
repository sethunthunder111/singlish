# singlish

Type Sinhala with English letters: `mama gedhara yanavaa` becomes මම ගෙදර යනවා.

[![The singlish page, with kohomadha typed and shown as large Sinhala letters](docs/preview.png)](https://sethunthunder111.github.io/singlish/)

**[Website](https://sethunthunder111.github.io/singlish/)** · **[Demo](https://sethunthunder111.github.io/singlish/demo.html)**

The typing rules follow [Easy Sinhala Unicode](https://www.easysinhalaunicode.com/). This is a separate project, written from scratch in TypeScript and not connected to that site.

## Use it in code

```sh
bun add singlish-ts
```

```ts
import { convert } from "singlish-ts";
convert("kohomadha?"); // කොහොමද?
```

If `bun add` can't find it, the first version isn't out yet. Copy [`src/convert.ts`](src/convert.ts) into your project instead: that one file is the whole package, with no dependencies.

`convert` is a pure function. For live typing, call it again with the whole text on every change.

## Work on it

You need [Bun](https://bun.sh).

```sh
bun install
bun dev        # both pages on http://localhost:3000, reloads as you edit
bun test
bun check      # types
bun site       # rebuilds docs/, the folder GitHub Pages serves
```

While `bun dev` is running there is also an endpoint, shaped like the original's:

```sh
curl http://localhost:3000/api/convert -d "data=kohomadha"
```

## Where things are

- `src/convert.ts`: the key tables, then the code that builds syllables. To change what a key types, edit a table.
- `index.html`, `src/landing.*`: the website.
- `demo.html`, `src/demo.*`: the demo.
- `src/theme.css`: colors and fonts for both.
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

## License

[MIT](LICENSE). The website's headings use the Abhaya Libre font, under the [SIL Open Font License](docs/abhaya-libre-license.txt).
