import { expect, it } from "vitest"
import { mergeEvents, type OnFireEvent } from "@/lib/onfire-events"

it("Register opens the event's own page on events.onfire.so", () => {
  const event = { id: 1, slug: "chat-x", title: "T", start_date: "2099-01-01T10:00:00Z", end_date: null } as OnFireEvent
  expect(mergeEvents([], [event])[0].registrationUrl).toBe("https://events.onfire.so/chat-x")
})
