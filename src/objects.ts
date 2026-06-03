/**
 * Shared object augmentation for tdlight-telegram-bot-api.
 *
 * Adds tdlight-only **optional** fields to existing Telegram objects and declares
 * the three new objects (`AuthorizationState`, `CallbackQueryAnswer`, `TdlightProxy`).
 *
 * Imported by every entry point (`.`, `/all`, `/user`) — these fields appear on
 * responses regardless of bot-vs-user mode, since they come from the server's JSON
 * serializers, not from a particular method.
 *
 * Field set verified against `tdlight-team/telegram-bot-api` `Client.cpp` JSON
 * serializers (`JsonUser`, `JsonChat`, `JsonMessage`, `JsonChatMember`). Fields the
 * current `@gramio/types` (Bot API 9.6) already ships — e.g. `tag` on chat members —
 * are intentionally NOT re-declared here.
 */
import type { TelegramUser } from "@gramio/types";

/**
 * Coarse online-status bucket tdlight exposes on users and private chats
 * (derived from the MTProto user status; the exact last-seen time, when known,
 * is in {@link TelegramUser.last_seen}).
 */
export type TdlightUserStatus =
	| "empty"
	| "month"
	| "week"
	| "offline"
	| "online"
	| "recently";

/**
 * State of the user-mode authorization flow. Returned by `authCode`,
 * `authPassword`, `registerUser`, and the initial (empty-method) phone-number
 * login POST. tdlight extra — only on servers started with `--allow-users`.
 */
export interface AuthorizationState {
	/** Current step of the login state machine. */
	authorization_state:
		| "wait_code"
		| "wait_password"
		| "wait_registration"
		| "ready"
		| "unknown";
	/** The user token, returned once after a successful phone-number login. */
	token?: string;
	/** Seconds until the requested code expires. */
	timeout?: number;
	/** Hint for the 2FA password, if one is set. */
	password_hint?: string;
	/** Whether a recovery email address is configured for the account. */
	has_recovery_email_address?: boolean;
}

/**
 * Result of `getCallbackQueryAnswer` — the bot/user invokes a callback button and
 * receives the answer the originating bot would have shown. tdlight extra.
 */
export interface CallbackQueryAnswer {
	/** Text of the answer (alert or toast). */
	text: string;
	/** Whether the client should show the text as an alert rather than a toast. */
	show_alert?: boolean;
	/** URL the button opens, if it is a URL button. */
	url?: string;
}

/**
 * An MTProto proxy registered on the tdlight server. Returned by `getProxies` and
 * `addProxy`. tdlight extra.
 */
export interface TdlightProxy {
	/** Server-assigned proxy identifier (used by `enableProxy`/`disableProxy`/`deleteProxy`). */
	id: number;
	/** Unix time the proxy was last used. */
	last_used_date: number;
	/** Whether the proxy is currently enabled. */
	is_enabled: boolean;
	/** Proxy host. */
	server: string;
	/** Proxy port. */
	port: number;
	/** Proxy protocol. */
	type: "mtproto" | "socks5" | "http";
	/** Username, for `socks5`/`http` proxies. */
	username?: string;
	/** Password, for `socks5`/`http` proxies. */
	password?: string;
	/** Secret, for `mtproto` proxies. */
	secret?: string;
	/** Whether an `http` proxy is HTTP-only. */
	http_only?: boolean;
}

/**
 * tdlight extras present on every chat-member variant (the official Bot API does
 * not expose these). Merged into all six `TelegramChatMember*` interfaces below.
 */
interface TdlightChatMemberExtras {
	/** Unix time the user joined the chat. tdlight extra. */
	joined_date?: number;
	/** The user who invited this member, when known. tdlight extra. */
	inviter?: TelegramUser;
}

declare module "@gramio/types" {
	interface TelegramUser {
		/** *Optional*. *True*, if the account is verified. tdlight extra. */
		is_verified?: boolean;
		/** *Optional*. *True*, if the account is flagged as a scam. tdlight extra. */
		is_scam?: boolean;
		/** *Optional*. *True*, if the account is flagged as fake. tdlight extra. */
		is_fake?: boolean;
		/** *Optional*. *True*, if the account has been deleted. tdlight extra. */
		is_deleted?: boolean;
		/** *Optional*. Coarse online-status bucket. tdlight extra. */
		user_status?: TdlightUserStatus;
		/** *Optional*. Unix time the user was last seen (only on `offline` status). tdlight extra. */
		last_seen?: number;
	}

	interface TelegramChat {
		/** *Optional*. *True*, if the chat is verified. tdlight extra. */
		is_verified?: boolean;
		/** *Optional*. *True*, if the chat is flagged as a scam. tdlight extra. */
		is_scam?: boolean;
		/** *Optional*. *True*, if the chat is flagged as fake. tdlight extra. */
		is_fake?: boolean;
		/** *Optional*. Distance to the chat location, in meters (nearby/search results only). tdlight extra. */
		distance?: number;
	}

	interface TelegramMessage {
		/** *Optional*. Number of times the message has been viewed (channels). tdlight extra. */
		views?: number;
		/** *Optional*. Number of times the message has been forwarded. tdlight extra. */
		forwards?: number;
		/** *Optional*. *True*, if the message is scheduled (its `message_id` is negative). tdlight extra. */
		is_scheduled?: boolean;
		/** *Optional*. Unix time the scheduled message will be sent. tdlight extra. */
		scheduled_at?: number;
	}

	interface TelegramChatMemberOwner extends TdlightChatMemberExtras {}
	interface TelegramChatMemberAdministrator extends TdlightChatMemberExtras {}
	interface TelegramChatMemberMember extends TdlightChatMemberExtras {}
	interface TelegramChatMemberRestricted extends TdlightChatMemberExtras {}
	interface TelegramChatMemberLeft extends TdlightChatMemberExtras {}
	interface TelegramChatMemberBanned extends TdlightChatMemberExtras {}
}
