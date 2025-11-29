CREATE TABLE `advertisements` (
	`id` int AUTO_INCREMENT NOT NULL,
	`receiptNumber` varchar(20) NOT NULL,
	`issueDate` varchar(10) NOT NULL,
	`advertiserName` text NOT NULL,
	`amountInWords` text NOT NULL,
	`amountInNumbers` int NOT NULL,
	`numberOfTimes` int NOT NULL,
	`subject` text NOT NULL,
	`orderNumber` varchar(50),
	`signatureLocation` text,
	`paymentMethod` enum('نقدی','چک','رسید') NOT NULL,
	`userId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `advertisements_id` PRIMARY KEY(`id`),
	CONSTRAINT `advertisements_receiptNumber_unique` UNIQUE(`receiptNumber`)
);
--> statement-breakpoint
CREATE TABLE `printDates` (
	`id` int AUTO_INCREMENT NOT NULL,
	`advertisementId` int NOT NULL,
	`printDate` varchar(10) NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `printDates_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `receiptCounter` (
	`id` int AUTO_INCREMENT NOT NULL,
	`lastNumber` int NOT NULL DEFAULT 0,
	`year` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	`updatedAt` timestamp NOT NULL DEFAULT (now()) ON UPDATE CURRENT_TIMESTAMP,
	CONSTRAINT `receiptCounter_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `receipts` (
	`id` int AUTO_INCREMENT NOT NULL,
	`advertisementId` int NOT NULL,
	`receiptContent` text NOT NULL,
	`pdfUrl` varchar(500),
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `receipts_id` PRIMARY KEY(`id`)
);
--> statement-breakpoint
CREATE TABLE `reports` (
	`id` int AUTO_INCREMENT NOT NULL,
	`reportType` enum('daily','monthly','yearly') NOT NULL,
	`reportDate` varchar(10) NOT NULL,
	`totalAmount` int NOT NULL,
	`advertisementCount` int NOT NULL,
	`reportContent` text NOT NULL,
	`pdfUrl` varchar(500),
	`userId` int NOT NULL,
	`createdAt` timestamp NOT NULL DEFAULT (now()),
	CONSTRAINT `reports_id` PRIMARY KEY(`id`)
);
