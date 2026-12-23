// Seasonal dressing for the public site. It switches itself off: nothing has to be removed or redeployed in January.
// To run it again, change these two dates (Dutch winter time, UTC+1; `ends` is the first moment it is off).
export const CHRISTMAS = { starts: "2026-12-01T00:00:00+01:00", ends: "2027-01-02T00:00:00+01:00" } as const;

export function isChristmas(now: Date = new Date()): boolean {
  return now >= new Date(CHRISTMAS.starts) && now < new Date(CHRISTMAS.ends);
}
