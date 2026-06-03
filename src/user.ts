/**
 * `@gramio/tdlight/user` — the **user-only** tdlight delta.
 *
 * Importing this module augments `@gramio/types` with the extra object fields and
 * ONLY the user-only methods (`searchMessages`, `votePoll`, `getChats`, the auth
 * flow, …). It does NOT add the bot-capable methods (`ping`, `getChatMembers`,
 * proxies). For the full userbot surface (bot-capable + user-only) import
 * `@gramio/tdlight/all` instead.
 *
 * @module
 */
import "./objects.ts";
import "./methods.user.ts";

export type {
	AuthorizationState,
	CallbackQueryAnswer,
	TdlightProxy,
	TdlightUserStatus,
} from "./objects.ts";
