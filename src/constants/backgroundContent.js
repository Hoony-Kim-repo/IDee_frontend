/**
 * Limits for the content slots on the back of the card, shared by the content editors (pages/Dashboard/Create/editors/types/*)
 * and the Zod schema (pages/Dashboard/Create/schema/createProfileSchema.js).
 * More limits are added here when the other editors are reviewed.
 */

// A slot is only a part of the card back (a quarter in the 4-slot layout).
// Adjust after checking how much text really fits on the card.
export const MAX_TEXT_CONTENT_LENGTH = 300;
