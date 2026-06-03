/**
 * `@gramio/tdlight` — the **bot** type surface for
 * [tdlight-telegram-bot-api](https://github.com/tdlight-team/tdlight-telegram-bot-api).
 *
 * Importing this module augments `@gramio/types` with tdlight's bot-capable methods
 * (`ping`, `getChatMembers`, `getMessageInfo`, proxies, …), the message-scheduling
 * params (`send_at` / `repeat_period`), the range form of `deleteMessages`, and the
 * extra object fields (`is_scam`, `views`, `joined_date`, …). It does NOT add the
 * user-only methods — use `@gramio/tdlight/all` (bot + user) or `@gramio/tdlight/user`
 * (user-only) for those.
 *
 * @example
 * ```ts
 * import { Bot } from "gramio";
 * import "@gramio/tdlight"; // augments bot.api with tdlight's bot-mode methods
 *
 * const bot = new Bot(process.env.BOT_TOKEN as string, {
 *   api: { baseURL: "http://localhost:8081/bot" }, // your tdlight server
 * });
 *
 * const delay = await bot.api.ping();              // number
 * const members = await bot.api.getChatMembers({ chat_id: -100123, filter: "admins" });
 * ```
 *
 * @module
 */
import "./objects.ts";
import "./methods.bot.ts";

export type {
	AuthorizationState,
	CallbackQueryAnswer,
	TdlightProxy,
	TdlightUserStatus,
} from "./objects.ts";
