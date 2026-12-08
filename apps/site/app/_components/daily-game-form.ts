/**
 * Where the daily-game signup posts (pit.world sends the confirmation link and
 * owns the list) and which list it joins. Kept out of the .tsx so the root
 * vitest run, which does not transform JSX, can pin them.
 */
export const DAILY_GAME_SUBSCRIBE = "https://pit.world/subscribe";
export const DAILY_GAME_SITE = "games.pit.world";
