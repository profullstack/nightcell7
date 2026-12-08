import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { DAILY_GAME_SITE, DAILY_GAME_SUBSCRIBE } from "./daily-game-form";

// The root vitest run does not transform JSX, so the markup is pinned from source.
const component = readFileSync(new URL("./daily-game-signup.tsx", import.meta.url), "utf8");
const home = readFileSync(new URL("../page.tsx", import.meta.url), "utf8");

describe("daily game signup", () => {
  it("posts to pit.world for the games.pit.world list", () => {
    expect(DAILY_GAME_SUBSCRIBE).toBe("https://pit.world/subscribe");
    expect(DAILY_GAME_SITE).toBe("games.pit.world");
    expect(component).toContain("action={DAILY_GAME_SUBSCRIBE}");
    expect(component).toContain('method="post"');
    expect(component).toMatch(/name="site" value=\{DAILY_GAME_SITE\}/);
  });

  it("has a required email field and an off-screen honeypot", () => {
    expect(component).toMatch(/type="email"\s+name="email"/);
    expect(component).toContain("maxLength={254}");
    expect(component).toMatch(/name="website"[\s\S]*tabIndex=\{-1\}[\s\S]*aria-hidden="true"/);
    expect(component).toContain("Send me the daily game");
  });

  it("is on the home page", () => {
    expect(home).toContain("<DailyGameSignup />");
  });
});
