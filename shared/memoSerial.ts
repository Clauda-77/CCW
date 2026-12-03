 export const MEMOS_PER_FOLDER = 50;
export const MEMO_PRINT_ROWS_PER_PAGE = 11;

export type MemoSerialUsage = {
  memoNumber: string | number;
  itemCount: string | number;
};

export function memoPageCount(itemCount: number): number {
  return Math.max(
    1,
    Math.ceil(Math.max(0, Number(itemCount) || 0) / MEMO_PRINT_ROWS_PER_PAGE)
  );
}

/** Return the next page serial after all stored memo pages in a register/folder. */
export function nextMemoPageSerial(
  existingMemos: ReadonlyArray<MemoSerialUsage>
): number | null {
  let lastUsedSerial = 0;
  for (let index = 0; index < existingMemos.length; index += 1) {
    const entry = existingMemos[index];
    const start = Number(entry.memoNumber);
    if (!Number.isInteger(start) || start < 1 || start > MEMOS_PER_FOLDER)
      continue;
    lastUsedSerial = Math.max(
      lastUsedSerial,
      start + memoPageCount(Number(entry.itemCount)) - 1
    );
  }
  return lastUsedSerial >= MEMOS_PER_FOLDER ? null : lastUsedSerial + 1;
}

export function memoSerialRangeFits(start: number, pageCount: number): boolean {
  return (
    Number.isInteger(start) &&
    start >= 1 &&
    Number.isInteger(pageCount) &&
    pageCount >= 1 &&
    start + pageCount - 1 <= MEMOS_PER_FOLDER
  );
}

export function memoSerialRangesOverlap(
  firstStart: number,
  firstPageCount: number,
  secondStart: number,
  secondPageCount: number
): boolean {
  const firstEnd = firstStart + firstPageCount - 1;
  const secondEnd = secondStart + secondPageCount - 1;
  return firstStart <= secondEnd && secondStart <= firstEnd;
}
