/**
 * The daily game by email: one short game a day from the pit.world games
 * network (pit.world/games). A plain form that posts to pit.world, which sends
 * a confirmation link first (newsletter source games.pit.world). Works with
 * JavaScript off. The gateway sends no Content-Security-Policy today; if one is
 * added, its form-action must allow https://pit.world (pinned by the gateway
 * route tests).
 */
import { DAILY_GAME_SITE, DAILY_GAME_SUBSCRIBE } from "./daily-game-form";

export function DailyGameSignup() {
  return (
    <section className="section daily-game" aria-labelledby="daily-game-title">
      <div className="shell">
        <p className="section__label">Daily game</p>
        <h2 id="daily-game-title">Get the daily game by email</h2>
        <p className="lede">
          One short game a day from <a href="https://pit.world/games">pit.world games</a>. We send a
          confirmation link first; every game email has a one-click unsubscribe.
        </p>
        <form className="auth-form daily-game__form" action={DAILY_GAME_SUBSCRIBE} method="post">
          <div className="auth-form__row">
            <label htmlFor="daily-game-email">Email address</label>
            <input
              id="daily-game-email"
              type="email"
              name="email"
              placeholder="you@example.com"
              autoComplete="email"
              maxLength={254}
              required
            />
          </div>
          <input type="hidden" name="site" value={DAILY_GAME_SITE} />
          <input
            className="daily-game__hp"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <button className="button button--primary" type="submit">
            Send me the daily game
          </button>
        </form>
      </div>
    </section>
  );
}
