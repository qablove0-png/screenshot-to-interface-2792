import { describe, expect, it } from "vitest";
import { canCompletePickup, canDeleteFakePickup, vendorCanOperatePickup, vendorCanReviewInspection } from "./staff-rules";
import { createVendorSchema, staffEmail, submitInspectionSchema, inspectionEvidenceErrors, incompleteInspectionStage } from "./staff";

describe("staff authorization and inspection rules", () => {
  const fake = { status: "requested", payment_status: "pending", paid_at: null, payment_reference: null, purchase_price: null, commission_amount: null, dispute_status: "none" };
  it("allows permanent removal of a fake incoming request without financial history", () => {
    expect(canDeleteFakePickup(fake)).toBe(true);
    expect(canDeleteFakePickup({ ...fake, status: "assigned" })).toBe(true);
  });
  it("protects completed jobs from fake-request deletion", () => {
    expect(canDeleteFakePickup({ ...fake, status: "completed" })).toBe(false);
  });
  it("retains financial history even after the current payment fields are cleared", () => {
    expect(canDeleteFakePickup(fake, [{ event_type: "payment_dispute_updated" }])).toBe(false);
    expect(canDeleteFakePickup(fake, [{ event_type: "inspection_approved" }])).toBe(false);
    expect(canDeleteFakePickup(fake, [{ event_type: "test_created" }])).toBe(true);
  });
  it("protects payment and commercial records from fake-request deletion", () => {
    for (const changes of [{ payment_status: "paid" }, { payment_status: "processing" }, { paid_at: "2026-12-13" }, { payment_reference: "payment-123" }, { purchase_price: 1000 }, { commission_amount: 100 }, { dispute_status: "open" }]) {
      expect(canDeleteFakePickup({ ...fake, ...changes })).toBe(false);
    }
  });
  it("requires seller ID evidence even when device photos are already uploaded", () => {
    expect(inspectionEvidenceErrors([{ kind: "device" }, { kind: "device" }])).toEqual(["Upload the seller's ID photo."]);
    expect(inspectionEvidenceErrors([{ kind: "device" }, { kind: "id_proof" }])).toEqual([]);
  });
  it("requires device evidence as well as seller ID", () => {
    expect(inspectionEvidenceErrors([{ kind: "id_proof" }])).toEqual(["Upload at least one device photo."]);
  });
  it("returns the unanswered questionnaire stage instead of silently disabling submission", () => {
    expect(incompleteInspectionStage({ on: true, calls: true, touch: true, originalScreen: true, unlocked: true })).toBe(1);
    expect(incompleteInspectionStage({ on: true, calls: true, touch: true, originalScreen: true, unlocked: true, physicalDefects: [], faults: [], accessories: [], bill: false, age: 3, warranty: "Not sure" })).toBe(-1);
  });
  it("allows completion only after the vendor approves the inspection", () => {
    expect(canCompletePickup("pending")).toBe(false);
    expect(canCompletePickup("rejected")).toBe(false);
    expect(canCompletePickup("approved")).toBe(true);
  });
  it("allows only the assigned vendor to review their own unapproved inspection", () => {
    const vendorId = "11111111-1111-4111-8111-111111111111";
    const otherVendorId = "22222222-2222-4222-8222-222222222222";
    const pickup = { assigned_vendor_id: vendorId, status: "inspection" };
    const inspection = { vendor_id: vendorId, status: "pending" };
    expect(vendorCanReviewInspection(pickup, inspection, vendorId)).toBe(true);
    expect(vendorCanReviewInspection(pickup, inspection, otherVendorId)).toBe(false);
    expect(vendorCanReviewInspection(pickup, { ...inspection, vendor_id: null }, vendorId)).toBe(false);
    expect(vendorCanReviewInspection(pickup, { ...inspection, status: "approved" }, vendorId)).toBe(false);
    expect(vendorCanReviewInspection({ ...pickup, status: "completed" }, inspection, vendorId)).toBe(false);
  });
  it("allows a vendor to operate only their own unfinished assignment", () => {
    const vendorId = "11111111-1111-4111-8111-111111111111";
    expect(
      vendorCanOperatePickup({ assigned_vendor_id: vendorId, status: "assigned" }, vendorId),
    ).toBe(true);
    expect(
      vendorCanOperatePickup({ assigned_vendor_id: null, status: "requested" }, vendorId),
    ).toBe(false);
    expect(
      vendorCanOperatePickup({ assigned_vendor_id: vendorId, status: "completed" }, vendorId),
    ).toBe(false);
  });
  it("uses normalized usernames for private staff credentials", () => {
    expect(staffEmail("Nikhil7011")).toBe("nikhil7011@staff.cellz.internal");
  });
  it("requires a vendor password of at least eight characters", () => {
    expect(
      createVendorSchema.safeParse({ username: "vendor01", password: "short", commissionRate: 10 })
        .success,
    ).toBe(false);
    expect(
      createVendorSchema.safeParse({
        username: "vendor01",
        password: "eightchars",
        commissionRate: 10,
      }).success,
    ).toBe(true);
  });
  it("keeps IMEI optional but requires exactly fifteen digits when supplied", () => {
    const input = {
      pickupId: "11111111-1111-4111-8111-111111111111",
      assessment: {},
      imei: "",
      imei2: "",
      conditionNotes: "",
      suggestedPrice: null,
    };
    expect(submitInspectionSchema.safeParse(input).success).toBe(true);
    expect(submitInspectionSchema.safeParse({ ...input, imei: "12345678901234" }).success).toBe(
      false,
    );
    expect(submitInspectionSchema.safeParse({ ...input, imei: "123456789012345" }).success).toBe(
      true,
    );
  });
});
