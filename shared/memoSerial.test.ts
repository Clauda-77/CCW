 import { describe, expect, it } from "vitest";
import {
  MEMO_PRINT_ROWS_PER_PAGE,
  MEMOS_PER_FOLDER,
  memoPageCount,
  memoSerialRangeFits,
  memoSerialRangesOverlap,
  nextMemoPageSerial,
} from "./memoSerial";

describe("تسلسل صفحات المذكرات داخل المجلد", () => {
  it("يبدأ بالرقم 1 عندما يكون المجلد فارغًا", () => {
    expect(nextMemoPageSerial([])).toBe(1);
  });

  it("يحجز رقمًا لكل صفحة ويبدأ التالي بعد آخر صفحة", () => {
    expect(memoPageCount(1)).toBe(1);
    expect(memoPageCount(MEMO_PRINT_ROWS_PER_PAGE)).toBe(1);
    expect(memoPageCount(MEMO_PRINT_ROWS_PER_PAGE + 1)).toBe(2);
    expect(
      nextMemoPageSerial([{ memoNumber: "1", itemCount: 12 }])
    ).toBe(3);
    expect(
      nextMemoPageSerial([
        { memoNumber: "1", itemCount: 12 },
        { memoNumber: "3", itemCount: 1 },
      ])
    ).toBe(4);
    expect(
      nextMemoPageSerial([{ memoNumber: "25", itemCount: 12 }])
    ).toBe(27);
    expect(
      nextMemoPageSerial([{ memoNumber: "7", itemCount: 11 }])
    ).toBe(8);
    expect(
      nextMemoPageSerial([
        { memoNumber: "25", itemCount: 12 },
        { memoNumber: "27", itemCount: 23 },
      ])
    ).toBe(30);
  });

  it("يرفض الحجز إذا تجاوزت صفحات المذكرة الرقم 50", () => {
    expect(MEMOS_PER_FOLDER).toBe(50);
    expect(memoSerialRangeFits(49, 2)).toBe(true);
    expect(memoSerialRangeFits(50, 2)).toBe(false);
    expect(
      nextMemoPageSerial([{ memoNumber: 50, itemCount: 1 }])
    ).toBeNull();
  });

  it("يكشف تداخل نطاق أرقام الصفحات عند تعديل مذكرة", () => {
    expect(memoSerialRangesOverlap(1, 2, 3, 1)).toBe(false);
    expect(memoSerialRangesOverlap(1, 3, 3, 1)).toBe(true);
  });

  it("يتجاهل أرقام المذكرات القديمة غير الرقمية أو خارج المجال", () => {
    expect(
      nextMemoPageSerial([{ memoNumber: "legacy-44", itemCount: 11 }])
    ).toBe(1);
  });
});
