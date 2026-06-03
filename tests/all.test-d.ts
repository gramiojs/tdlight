/**
 * Type-level test for the full entry `@gramio/tdlight/all` (bot + user).
 *
 * Run via `tsc -p tsconfig.test-all.json`. Here both method surfaces are present;
 * only the spec-name traps remain absent.
 */
import type { APIMethods, TelegramMessage } from "@gramio/types";
import "../src/all.ts";

declare const api: APIMethods;

// --- bot-capable surface present ---
const pingResult: Promise<number> = api.ping();
api.getChatMembers({ chat_id: 1 });
api.deleteMessages({ chat_id: 1, message_ids: [], start: 1, end: 5 });
api.sendMessage({ chat_id: 1, text: "x", send_at: "online" });

// --- user-only surface present ---
const found: Promise<TelegramMessage[]> = api.searchMessages({ query: "x" });
api.votePoll({ chat_id: 1, message_id: 2, option_ids: [0] });
api.addChatMembers({ chat_id: 1, user_id: 2 });
api.editMessageScheduling({ chat_id: 1, message_id: 2, send_at: "online" });

void pingResult;
void found;

// --- spec-name traps never exist, even on the full entry ---
// @ts-expect-error route is `votepoll`
api.setPollAnswer;
// @ts-expect-error route is `getmemorystats`
api.optimizeMemory;
// @ts-expect-error route is `addchatmembers` (plural)
api.addChatMember;
// @ts-expect-error login is an empty-method POST, not a method
api.userLogin;
