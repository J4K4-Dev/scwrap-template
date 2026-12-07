import * as Cloudflare from "@alchemy.run/cloudflare";
import * as Scwrap from "@scwrap/instance";
import * as Alchemy from "alchemy";
import { Effect, Layer } from "effect";

export default Alchemy.Stack(
  "Scrapers",
  {
    providers: Layer.mergeAll(Cloudflare.providers(), Scwrap.providers()),
    state: Cloudflare.state(),
  },
  Effect.gen(function* scrapers() {
    // Add `domain: "scwrap.example.com"` to serve it on a domain of the account.
    const scwrap = yield* Scwrap.Instance("Scwrap");

    yield* Scwrap.Releases("Scrapers", {
      from: new URL("./scrapers/", import.meta.url),
      instance: scwrap,
    });

    return { url: scwrap.url };
  })
);
