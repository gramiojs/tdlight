/**
 * `@gramio/tdlight/all` — the **full** tdlight type surface (bot + user).
 *
 * Importing this module augments `@gramio/types` with everything the default entry
 * adds (bot-capable methods, scheduling params, `deleteMessages` range, object
 * fields) PLUS the user-only methods (`searchMessages`, `votePoll`, `getChats`,
 * the auth flow, …). Use this for a userbot, which legitimately calls both bot-capable
 * and user-only methods.
 *
 * @example
 * ```ts
 * import { Bot } from "gramio";
 * import "@gramio/tdlight/all";
 *
 * const userbot = new Bot(USER_TOKEN, {
 *   api: { baseURL: "http://localhost:8081/user" }, // note the /user prefix
 * });
 *
 * const found = await userbot.api.searchMessages({ query: "invoice" }); // TelegramMessage[]
 * await userbot.api.votePoll({ chat_id: -100123, message_id: 42, option_ids: [0] });
 * ```
 *
 * @module
 */
import "./objects.ts";
import "./methods.bot.ts";
import "./methods.user.ts";

export type {
	AuthorizationState,
	CallbackQueryAnswer,
	TdlightProxy,
	TdlightUserStatus,
} from "./objects.ts";
