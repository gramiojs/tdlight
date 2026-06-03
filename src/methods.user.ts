/**
 * User-only tdlight methods — these require a `/user{token}` session (a server
 * started with `--allow-users`, logged in as a real account). Calling them with a
 * bot token fails server-side. They are intentionally absent from the default
 * (`@gramio/tdlight`) entry so a bot-token project's `bot.api` is not polluted with
 * methods it cannot call; import `@gramio/tdlight/all` or `@gramio/tdlight/user` to
 * opt in.
 *
 * Method names are the C++ routes from `Client.cpp`. Notable traps where the OpenAPI
 * spec lies: the route is `votepoll` (NOT `setPollAnswer`) and `addchatmembers`
 * (plural, NOT `addChatMember`). `userLogin` is NOT a method at all — login is an
 * empty-method POST to `/user{token}/` with `phone_number`, handled by a runtime
 * helper (out of scope for this types-only package).
 */
import type {
	CallAPI,
	CallAPIWithOptionalParams,
	CallAPIWithoutParams,
} from "@gramio/types/utils";
import type { AuthorizationState, CallbackQueryAnswer } from "./objects.ts";

declare module "@gramio/types" {
	interface APIMethods {
		// --- auth flow (each step returns the next AuthorizationState) ---
		/** Submit the login code. tdlight extra (`authcode`). */
		authCode: CallAPI<{ code: number }, AuthorizationState>;
		/**
		 * Submit the 2FA password. tdlight extra.
		 *
		 * @remarks Route is `authpassword` (an alias of the primary `2fapassword`).
		 */
		authPassword: CallAPI<{ password: string }, AuthorizationState>;
		/**
		 * Register a brand-new account after login. tdlight extra (`registeruser`).
		 *
		 * @remarks Requires the server flag `--allow-users-registration`.
		 */
		registerUser: CallAPI<
			{
				first_name: string;
				last_name?: string;
				disable_notification?: boolean;
			},
			AuthorizationState
		>;

		// --- chats ---
		/** List the account's chats. tdlight extra (`getchats`). */
		getChats: CallAPIWithOptionalParams<
			{ offset_chat_id?: number },
			import("@gramio/types").TelegramChat[]
		>;
		/** List chats in common with a user. tdlight extra (`getcommonchats`). */
		getCommonChats: CallAPI<
			{ user_id: number; offset_chat_id?: number },
			import("@gramio/types").TelegramChat[]
		>;
		/** List inactive chats. tdlight extra (`getinactivechats`). */
		getInactiveChats: CallAPIWithoutParams<
			import("@gramio/types").TelegramChat[]
		>;
		/** Search public chats by query. tdlight extra (`searchpublicchats`). */
		searchPublicChats: CallAPI<
			{ query: string },
			import("@gramio/types").TelegramChat[]
		>;
		/** Create a group, supergroup, or channel. tdlight extra (`createchat`). */
		createChat: CallAPI<
			{
				title: string;
				type: "group" | "supergroup" | "channel";
				user_ids?: number[];
				description?: string;
				message_auto_delete_time?: number;
			},
			import("@gramio/types").TelegramChat
		>;
		/** Join a chat by id or invite link. tdlight extra (`joinchat`). */
		joinChat: CallAPI<
			{ chat_id?: number | string; invite_link?: string },
			true
		>;
		/**
		 * Add a member to a chat. tdlight extra.
		 *
		 * @remarks Route is `addchatmembers` (plural); `addChatMember` (singular) 404s.
		 */
		addChatMembers: CallAPI<
			{ chat_id: number | string; user_id: number },
			true
		>;
		/**
		 * Report a chat. tdlight extra (`reportchat`).
		 *
		 * @remarks Accepted but a no-op on current builds (handler body is commented out).
		 */
		reportChat: CallAPI<
			{
				chat_id: number | string;
				reason: string;
				message_ids?: number[];
			},
			true
		>;
		/** Delete the history of a chat. tdlight extra (`deletechathistory`). */
		deleteChatHistory: CallAPI<
			{
				chat_id: number | string;
				for_everyone?: boolean;
				remove_from_chat_list?: boolean;
			},
			true
		>;

		// --- messages ---
		/** Global message search. tdlight extra (`searchmessages`). */
		searchMessages: CallAPI<
			{
				query: string;
				offset?: number;
				offset_date?: number;
				offset_chat_id?: number;
				offset_message_id?: number;
				filter?: string;
				only_in_channels?: boolean;
			},
			import("@gramio/types").TelegramMessage[]
		>;
		/** Search messages within one chat. tdlight extra (`searchchatmessages`). */
		searchChatMessages: CallAPI<
			{
				chat_id: number | string;
				query: string;
				from_user_id?: number;
				from_message_id?: number;
				filter?: string;
			},
			import("@gramio/types").TelegramMessage[]
		>;
		/** List scheduled messages in a chat. tdlight extra (`getscheduledmessages`). */
		getScheduledMessages: CallAPI<
			{ chat_id: number | string },
			import("@gramio/types").TelegramMessage[]
		>;
		/** Reschedule (or send-now) a scheduled message. tdlight extra (`editmessagescheduling`). */
		editMessageScheduling: CallAPI<
			{
				chat_id: number | string;
				message_id: number;
				send_at?: number | "online";
				repeat_period?: number;
			},
			import("@gramio/types").TelegramMessage
		>;

		// --- interaction ---
		/**
		 * Vote in a poll. tdlight extra.
		 *
		 * @remarks Route is `votepoll`, NOT `setPollAnswer` (which 404s).
		 */
		votePoll: CallAPI<
			{
				chat_id: number | string;
				message_id: number;
				option_ids: number[];
			},
			true
		>;
		/** Invoke a callback button and read the answer. tdlight extra (`getcallbackqueryanswer`). */
		getCallbackQueryAnswer: CallAPI<
			{
				chat_id: number | string;
				message_id: number;
				callback_data: string;
			},
			CallbackQueryAnswer
		>;
	}
}
