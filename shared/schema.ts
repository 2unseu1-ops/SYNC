import { pgTable, text, serial, boolean, timestamp, integer, varchar } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Members table
export const members = pgTable("members", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 100 }).notNull(),
  isLeader: boolean("is_leader").default(false).notNull(),
  avatar: text("avatar"),
});

export const membersRelations = relations(members, ({ many }) => ({
  attendance: many(attendance),
  tasks: many(tasks),
  comments: many(comments),
}));

export type Member = typeof members.$inferSelect;
export const insertMemberSchema = createInsertSchema(members).omit({ id: true });
export type InsertMember = z.infer<typeof insertMemberSchema>;

// Events table (calendar)
export const events = pgTable("events", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  date: timestamp("date").notNull(),
  startTime: varchar("start_time", { length: 10 }).notNull(),
  endTime: varchar("end_time", { length: 10 }).notNull(),
  location: varchar("location", { length: 200 }),
  type: varchar("type", { length: 50 }).notNull(), // practice, event, meeting
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const eventsRelations = relations(events, ({ many }) => ({
  attendance: many(attendance),
}));

export type Event = typeof events.$inferSelect;
export const insertEventSchema = createInsertSchema(events).omit({ id: true, createdAt: true });
export type InsertEvent = z.infer<typeof insertEventSchema>;

// Attendance table
export const attendance = pgTable("attendance", {
  id: serial("id").primaryKey(),
  eventId: integer("event_id").notNull().references(() => events.id, { onDelete: 'cascade' }),
  memberId: integer("member_id").notNull().references(() => members.id, { onDelete: 'cascade' }),
  status: varchar("status", { length: 20 }).notNull(), // present, late, absent
  arrivalTime: varchar("arrival_time", { length: 10 }),
});

export const attendanceRelations = relations(attendance, ({ one }) => ({
  event: one(events, {
    fields: [attendance.eventId],
    references: [events.id],
  }),
  member: one(members, {
    fields: [attendance.memberId],
    references: [members.id],
  }),
}));

export type Attendance = typeof attendance.$inferSelect;
export const insertAttendanceSchema = createInsertSchema(attendance).omit({ id: true });
export type InsertAttendance = z.infer<typeof insertAttendanceSchema>;

// Tasks table (checklist)
export const tasks = pgTable("tasks", {
  id: serial("id").primaryKey(),
  text: varchar("text", { length: 300 }).notNull(),
  category: varchar("category", { length: 50 }).notNull(),
  completed: boolean("completed").default(false).notNull(),
  assigneeId: integer("assignee_id").references(() => members.id, { onDelete: 'set null' }),
  assigneeName: varchar("assignee_name", { length: 100 }), // For "ALL" or custom names
  dueDate: timestamp("due_date"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const tasksRelations = relations(tasks, ({ one }) => ({
  assignee: one(members, {
    fields: [tasks.assigneeId],
    references: [members.id],
  }),
}));

export type Task = typeof tasks.$inferSelect;
export const insertTaskSchema = createInsertSchema(tasks).omit({ id: true, createdAt: true });
export type InsertTask = z.infer<typeof insertTaskSchema>;

// Videos table
export const videos = pgTable("videos", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 200 }).notNull(),
  description: text("description"),
  thumbnail: text("thumbnail"),
  videoUrl: text("video_url"),
  authorId: integer("author_id").notNull().references(() => members.id, { onDelete: 'cascade' }),
  version: varchar("version", { length: 20 }),
  views: integer("views").default(0).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const videosRelations = relations(videos, ({ one, many }) => ({
  author: one(members, {
    fields: [videos.authorId],
    references: [members.id],
  }),
  comments: many(comments),
}));

export type Video = typeof videos.$inferSelect;
export const insertVideoSchema = createInsertSchema(videos).omit({ id: true, createdAt: true, views: true });
export type InsertVideo = z.infer<typeof insertVideoSchema>;

// Comments table
export const comments = pgTable("comments", {
  id: serial("id").primaryKey(),
  videoId: integer("video_id").notNull().references(() => videos.id, { onDelete: 'cascade' }),
  authorId: integer("author_id").notNull().references(() => members.id, { onDelete: 'cascade' }),
  text: text("text").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const commentsRelations = relations(comments, ({ one }) => ({
  video: one(videos, {
    fields: [comments.videoId],
    references: [videos.id],
  }),
  author: one(members, {
    fields: [comments.authorId],
    references: [members.id],
  }),
}));

export type Comment = typeof comments.$inferSelect;
export const insertCommentSchema = createInsertSchema(comments).omit({ id: true, createdAt: true });
export type InsertComment = z.infer<typeof insertCommentSchema>;

// Folders table
export const folders = pgTable("folders", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  icon: varchar("icon", { length: 50 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const foldersRelations = relations(folders, ({ many }) => ({
  files: many(files),
}));

export type Folder = typeof folders.$inferSelect;
export const insertFolderSchema = createInsertSchema(folders).omit({ id: true, createdAt: true });
export type InsertFolder = z.infer<typeof insertFolderSchema>;

// Files table
export const files = pgTable("files", {
  id: serial("id").primaryKey(),
  name: varchar("name", { length: 200 }).notNull(),
  size: varchar("size", { length: 50 }).notNull(),
  type: varchar("type", { length: 50 }).notNull(),
  folderId: integer("folder_id").notNull().references(() => folders.id, { onDelete: 'cascade' }),
  url: text("url"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const filesRelations = relations(files, ({ one }) => ({
  folder: one(folders, {
    fields: [files.folderId],
    references: [folders.id],
  }),
}));

export type File = typeof files.$inferSelect;
export const insertFileSchema = createInsertSchema(files).omit({ id: true, createdAt: true });
export type InsertFile = z.infer<typeof insertFileSchema>;
