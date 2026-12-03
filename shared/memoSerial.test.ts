import { describe, expect, it } from "vitest";
import { MEMOS_PER_FOLDER, nextAvailableMemoSerial } from "./memoSerial";

describe("تسلسل المذكرات داخل المجلد", () => {
  it("يبدأ بالرقم 1 عندما يكون المجلد فارغًا", () => {
    expect(nextAvailableMemoSerial([])).toBe(1);
  });

  it("يختار أول رقم متاح ضمن المجال من 1 إلى 50", () => {
    expect(nextAvailableMemoSerial(["1", "2", "4"])).toBe(3);
    expect(nextAvailableMemoSerial([50, 1, 2])).toBe(3);
  });

  it("يرفض تخصيص رقم بعد اكتمال الخمسين", () => {
    expect(MEMOS_PER_FOLDER).toBe(50);
    expect(nextAvailableMemoSerial(Array.from({ length: 50 }, (_, i) => i + 1))).toBeNull();
  });

  it("يتجاهل أرقام الاستيراد القديمة غير الرقمية أو خارج المجال", () => {
    expect(nextAvailableMemoSerial(["legacy-44", 0, 51])).toBe(1);
  });
});
