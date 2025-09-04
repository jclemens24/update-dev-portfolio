CREATE TABLE `session` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`expires_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `user`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `user` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`picture` text,
	`oauth_id` text,
	`username` text,
	`oauth_sub` text,
	`oauth_provider` text,
	`api_key` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`password_hash` text,
	CONSTRAINT "api_key_length_check" CHECK("user"."api_key" IS NULL OR LENGTH("user"."api_key") <= 255)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `user_email_unique` ON `user` (`email`);--> statement-breakpoint
CREATE UNIQUE INDEX `user_oauth_provider_oauth_id_unique` ON `user` (`oauth_provider`,`oauth_id`);