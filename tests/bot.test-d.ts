/**
 * Type-level test for the default (bot) entry `@gramio/tdlight`.
 *
 * Run via `tsc -p tsconfig.test-bot.json` — that project includes ONLY this file, so
 * the program's module graph is exactly `src/index.ts` → `objects` + `methods.bot`.
 * `src/methods.user.ts` is NOT in the program, which is what lets the negative
 * assertions below ("user-only methods are absent from the bot entry") hold —
 * declaration merging is whole-program global, so this isolation is essential.
 */
import type {
	APIMethods,
	DeleteMessagesParams,
	TelegramMessage,
	TelegramUser,
} from "@gramio/types";
import type { TdlightUserStatus } from "../src/index.ts";
import "../src/index.ts";

declare const api: APIMethods;

// --- bot-capable methods present and correctly typed ---
const pingResult: Promise<number> = api.ping();
const info: Promise<TelegramMessage> = api.getMessageInfo({
	chat_id: 1,
	message_id: 2,
});
api.getChatMembers({ chat_id: 1, filter: "admins" });
api.getParticipants({ chat_id: 1 });
const _memory: Promise<true> = api.getMemoryStats();
api.getProxies();
api.addProxy({ server: "1.2.3.4", port: 443, type: "mtproto", secret: "abc" });
api.deleteProxy({ proxy_id: 1 });

// --- deleteMessages: standard form + tdlight range fields (start/end) ---
api.deleteMessages({ chat_id: 1, message_ids: [1, 2] });
// the range fields are typed (message_ids stays required — see DeleteMessagesParams JSDoc)
const rangeDelete: DeleteMessagesParams = {
	chat_id: 1,
	message_ids: [],
	start: 1,
	end: 5,
};
void rangeDelete;

// --- scheduling params merged onto the send family ---
api.sendMessage({ chat_id: 1, text: "hi", send_at: "online", repeat_period: 60 });
api.sendPhoto({ chat_id: 1, photo: "file_id", send_at: 1_700_000_000 });

// --- object field extras (shared, present on any entry) ---
declare const user: TelegramUser;
const scam: boolean | undefined = user.is_scam;
const fake: boolean | undefined = user.is_fake;
const status: TdlightUserStatus | undefined = user.user_status;

// silence "declared but never read" for the assignment-only checks
void pingResult;
void info;
void scam;
void fake;
void status;

// --- user-only methods are ABSENT from the bot (default) entry ---
// @ts-expect-error searchMessages is user-only
api.searchMessages;
// @ts-expect-error votePoll is user-only
api.votePoll;
// @ts-expect-error getChats is user-only
api.getChats;
// @ts-expect-error authCode is user-only
api.authCode;

// --- spec-name traps never exist on ANY entry (the real routes are used instead) ---
// @ts-expect-error route is `votepoll` -> use votePoll
api.setPollAnswer;
// @ts-expect-error route is `getmemorystats` -> use getMemoryStats
api.optimizeMemory;
// @ts-expect-error route is `addchatmembers` (plural) -> use addChatMembers
api.addChatMember;
// @ts-expect-error login is an empty-method POST, not a method
api.userLogin;
