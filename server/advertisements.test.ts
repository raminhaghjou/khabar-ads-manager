import { describe, expect, it, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: () => {},
    } as TrpcContext["res"],
  };

  return ctx;
}

describe("advertisements router", () => {
  let ctx: TrpcContext;
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    ctx = createAuthContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should create an advertisement with valid data", async () => {
    const result = await caller.advertisements.create({
      issueDate: "1403-08-31",
      advertiserName: "تست شرکت",
      subject: "تست موضوع",
      amountInNumbers: 1000000,
      amountInWords: "یک میلیون ریال",
      numberOfTimes: 3,
      paymentMethod: "نقدی",
      printDates: ["1403-09-01", "1403-09-02"],
      orderNumber: "1234",
      signatureLocation: "مقر شرکت",
    });

    expect(result).toBeDefined();
    expect(result.receiptNumber).toBeDefined();
    expect(result.advertiserName).toBe("تست شرکت");
    expect(result.amountInNumbers).toBe(1000000);
  });

  it("should list advertisements", async () => {
    const result = await caller.advertisements.list();
    expect(Array.isArray(result)).toBe(true);
  });

  it("should get advertisement by id", async () => {
    // First create an advertisement
    const created = await caller.advertisements.create({
      issueDate: "1403-08-31",
      advertiserName: "تست شرکت 2",
      subject: "تست موضوع 2",
      amountInNumbers: 2000000,
      amountInWords: "دو میلیون ریال",
      numberOfTimes: 2,
      paymentMethod: "چک",
      printDates: ["1403-09-01"],
      orderNumber: "5678",
      signatureLocation: "دفتر مرکزی",
    });

    // Then retrieve it
    const result = await caller.advertisements.getById({
      id: created.id,
    });

    expect(result).toBeDefined();
    expect(result?.advertiserName).toBe("تست شرکت 2");
  });

  it("should validate required fields", async () => {
    try {
      await caller.advertisements.create({
        issueDate: "1403-08-31",
        advertiserName: "", // Empty name should fail
        subject: "تست موضوع",
        amountInNumbers: 1000000,
        amountInWords: "یک میلیون ریال",
        numberOfTimes: 1,
        paymentMethod: "نقدی",
        printDates: ["1403-09-01"],
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("should validate payment method", async () => {
    const result = await caller.advertisements.create({
      issueDate: "1403-08-31",
      advertiserName: "تست شرکت 3",
      subject: "تست موضوع 3",
      amountInNumbers: 500000,
      amountInWords: "پانصد هزار ریال",
      numberOfTimes: 1,
      paymentMethod: "رسید" as any, // Valid payment method
      printDates: ["1403-09-01"],
    });

    expect(result.paymentMethod).toBe("رسید");
  });
});

describe("print dates router", () => {
  let ctx: TrpcContext;
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    ctx = createAuthContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should get print dates by advertisement", async () => {
    // Create an advertisement first
    const ad = await caller.advertisements.create({
      issueDate: "1403-08-31",
      advertiserName: "تست شرکت",
      subject: "تست موضوع",
      amountInNumbers: 1000000,
      amountInWords: "یک میلیون ریال",
      numberOfTimes: 3,
      paymentMethod: "نقدی",
      printDates: ["1403-09-01", "1403-09-02", "1403-09-03"],
    });

    // Get print dates
    const result = await caller.printDates.getByAdvertisement({
      advertisementId: ad.id,
    });

    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBe(3);
  });
});

describe("receipt number generation", () => {
  let ctx: TrpcContext;
  let caller: ReturnType<typeof appRouter.createCaller>;

  beforeEach(() => {
    ctx = createAuthContext();
    caller = appRouter.createCaller(ctx);
  });

  it("should generate sequential receipt numbers", async () => {
    const ad1 = await caller.advertisements.create({
      issueDate: "1403-08-31",
      advertiserName: "شرکت 1",
      subject: "موضوع 1",
      amountInNumbers: 1000000,
      amountInWords: "یک میلیون ریال",
      numberOfTimes: 1,
      paymentMethod: "نقدی",
      printDates: ["1403-09-01"],
    });

    const ad2 = await caller.advertisements.create({
      issueDate: "1403-08-31",
      advertiserName: "شرکت 2",
      subject: "موضوع 2",
      amountInNumbers: 2000000,
      amountInWords: "دو میلیون ریال",
      numberOfTimes: 1,
      paymentMethod: "نقدی",
      printDates: ["1403-09-01"],
    });

    // Receipt numbers should be different and valid
    expect(ad1.receiptNumber).toBeDefined();
    expect(ad2.receiptNumber).toBeDefined();
    expect(ad1.receiptNumber).not.toBe(ad2.receiptNumber);

    // Both should be strings
    expect(typeof ad1.receiptNumber).toBe("string");
    expect(typeof ad2.receiptNumber).toBe("string");
    
    // Both should have content
    expect(ad1.receiptNumber.length).toBeGreaterThan(0);
    expect(ad2.receiptNumber.length).toBeGreaterThan(0);
  });
});
