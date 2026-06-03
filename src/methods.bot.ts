/**
 * Bot-capable tdlight methods — usable on a normal `/bot{token}` server (and also
 * on `/user{token}`). Also adds the tdlight scheduling params (`send_at` /
 * `repeat_period`) to the send family and the range form of `deleteMessages`.
 *
 * Method names are the ones the tdlight server actually routes (it lowercases the
 * incoming name and looks it up in `Client.cpp`'s `methods_.emplace` table). Where
 * the OpenAPI spec disagrees with the C++ route, the route wins — see the JSDoc
 * `@remarks` on the affected methods.
 */
import type { CallAPI, CallAPIWithoutParams } from "@gramio/types/utils";
import type { TdlightProxy } from "./objects.ts";

/**
 * tdlight scheduling params, accepted by the send/copy/forward family. Merged into
 * each `Send*Params` / `ForwardMessageParams` / `CopyMessageParams` interface.
 */
interface TdlightScheduling {
	/**
	 * *Users only*. Schedule the message instead of sending it now. Either a Unix
	 * timestamp no further than 365 days in the future, or the string `"online"` to
	 * send when the recipient is next online. Scheduled messages have a negative
	 * `message_id`. tdlight extra.
	 */
	send_at?: number | "online";
	/**
	 * *Users only*. Repeat period in seconds for a scheduled message (used together
	 * with a numeric `send_at`). tdlight extra.
	 */
	repeat_period?: number;
}

declare module "@gramio/types" {
	interface APIMethods {
		/** Get full information about a single message. tdlight extra (`getmessageinfo`). */
		getMessageInfo: CallAPI<
			{ chat_id: number | string; message_id: number },
			import("@gramio/types").TelegramMessage
		>;
		/**
		 * List members of a chat with an optional filter / search query. tdlight extra
		 * (`getchatmembers`; the alias {@link APIMethods.getParticipants} hits the same handler).
		 */
		getChatMembers: CallAPI<
			{
				chat_id: number | string;
				filter?: "members" | "banned" | "restricted" | "bots" | "admins";
				query?: string;
				offset?: number;
				/** 1-200. */
				limit?: number;
			},
			import("@gramio/types").TelegramChatMember[]
		>;
		/** Alias of {@link APIMethods.getChatMembers} (`getparticipants`). tdlight extra. */
		getParticipants: APIMethods["getChatMembers"];
		/**
		 * MTProto round-trip time in seconds. tdlight extra (`ping`).
		 *
		 * @remarks The README claims a string is returned; the OpenAPI spec and the C++
		 * handler return a number. Verify against your server build if it matters.
		 */
		ping: CallAPIWithoutParams<number>;
		/**
		 * Ask the server to free cached memory back to the OS. tdlight extra (`getmemorystats`).
		 *
		 * @remarks Route is `getmemorystats`, NOT `optimizeMemory` (which 404s). The handler
		 * body is commented out on current builds — effectively a no-op.
		 */
		getMemoryStats: CallAPIWithoutParams<true>;
		/**
		 * Toggle whether group members may invite others. tdlight extra (`togglegroupinvites`).
		 *
		 * @remarks Accepted but unimplemented on current builds (returns `false`).
		 */
		toggleGroupInvites: CallAPI<
			{ chat_id: number | string; enabled?: boolean },
			true
		>;

		/** List the proxies registered on the server. tdlight extra (`getproxies`). */
		getProxies: CallAPIWithoutParams<TdlightProxy[]>;
		/** Register a new proxy. tdlight extra (`addproxy`). */
		addProxy: CallAPI<
			{
				server: string;
				port: number;
				type: "mtproto" | "socks5" | "http";
				username?: string;
				password?: string;
				secret?: string;
				http_only?: boolean;
			},
			TdlightProxy
		>;
		/** Delete a proxy by id. tdlight extra (`deleteproxy`). */
		deleteProxy: CallAPI<{ proxy_id: number }, true>;
		/** Enable a proxy by id. tdlight extra (`enableproxy`). */
		enableProxy: CallAPI<{ proxy_id: number }, true>;
		/** Disable the active proxy. tdlight extra (`disableproxy`). */
		disableProxy: CallAPI<{ proxy_id: number }, true>;
	}

	/**
	 * tdlight adds a **range** form to `deleteMessages`: instead of `message_ids`,
	 * pass `start`/`end` (client message ids, `start < end`) to delete every message
	 * in the range. Supergroups only; capped by the server's `--max-batch-operations`.
	 *
	 * @remarks `@gramio/types` types `message_ids` as **required**, and TypeScript
	 * declaration merging cannot relax a required field. So the *range-only* call still
	 * type-requires `message_ids` (pass `[]`). The clean fix is upstream — see the
	 * package README "Known limitations". tdlight extra.
	 */
	interface DeleteMessagesParams {
		/** Start of the message-id range to delete (inclusive). tdlight extra. */
		start?: number;
		/** End of the message-id range to delete (inclusive). tdlight extra. */
		end?: number;
	}

	interface SendMessageParams extends TdlightScheduling {}
	interface ForwardMessageParams extends TdlightScheduling {}
	interface CopyMessageParams extends TdlightScheduling {}
	interface SendPhotoParams extends TdlightScheduling {}
	interface SendAudioParams extends TdlightScheduling {}
	interface SendDocumentParams extends TdlightScheduling {}
	interface SendVideoParams extends TdlightScheduling {}
	interface SendAnimationParams extends TdlightScheduling {}
	interface SendVoiceParams extends TdlightScheduling {}
	interface SendVideoNoteParams extends TdlightScheduling {}
	interface SendMediaGroupParams extends TdlightScheduling {}
	interface SendLocationParams extends TdlightScheduling {}
	interface SendVenueParams extends TdlightScheduling {}
	interface SendContactParams extends TdlightScheduling {}
	interface SendPollParams extends TdlightScheduling {}
	interface SendDiceParams extends TdlightScheduling {}
	interface SendStickerParams extends TdlightScheduling {}
}
