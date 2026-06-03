/**
 * Type-level test for the user-only entry `@gramio/tdlight/user`.
 *
 * Run via `tsc -p tsconfig.test-user.json` — the program graph is exactly
 * `src/user.ts` → `objects` + `methods.user`. `src/methods.bot.ts` is NOT included,
 * which is what lets the negative assertions ("bot-capable methods absent from the
 * user-only entry") hold.
 */
import type {
	APIMethods,
	TelegramChat,
	TelegramMessage,
} from "@gramio/types";
import type { AuthorizationState, CallbackQueryAnswer } from "../src/user.ts";
import "../src/user.ts";

declare const api: APIMethods;

// --- user-only methods present and correctly typed ---
const found: Promise<TelegramMessage[]> = api.searchMessages({ query: "x" });
const chats: Promise<TelegramChat[]> = api.getChats();
api.votePoll({ chat_id: 1, message_id: 2, option_ids: [0] });
api.addChatMembers({ chat_id: 1, user_id: 2 });
api.joinChat({ invite_link: "https://t.me/+abc" });
const auth: Promise<AuthorizationState> = api.authCode({ code: 12345 });
api.authPassword({ password: "hunter2" });
api.registerUser({ first_name: "Neo" });
const answer: Promise<CallbackQueryAnswer> = api.getCallbackQueryAnswer({
	chat_id: 1,
	message_id: 2,
	callback_data: "data",
});

void found;
void chats;
void auth;
void answer;

// --- bot-capable methods are ABSENT from the user-only entry (use /all for both) ---
// @ts-expect-error ping is bot-capable, not in the /user delta
api.ping;
// @ts-expect-error getChatMembers is bot-capable
api.getChatMembers;
// @ts-expect-error getProxies is bot-capable
api.getProxies;

// --- spec-name traps never exist ---
// @ts-expect-error route is `votepoll` -> use votePoll
api.setPollAnswer;
// @ts-expect-error route is `addchatmembers` (plural) -> use addChatMembers
api.addChatMember;
