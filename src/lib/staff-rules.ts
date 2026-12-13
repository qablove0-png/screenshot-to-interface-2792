export function canCompletePickup(inspectionStatus: string) {
  return inspectionStatus === "approved";
}

export function canDeleteFakePickup(pickup: {
  status: string;
  payment_status: string;
  paid_at: string | null;
  payment_reference: string | null;
  purchase_price: number | null;
  commission_amount: number | null;
  dispute_status: string;
}, events: readonly { event_type: string }[] = []) {
  return pickup.status !== "completed" &&
    ["pending", "failed"].includes(pickup.payment_status) &&
    !pickup.paid_at && !pickup.payment_reference &&
    !(pickup.purchase_price && pickup.purchase_price > 0) &&
    !(pickup.commission_amount && pickup.commission_amount > 0) &&
    pickup.dispute_status === "none" &&
    !events.some((event) => ["payment_dispute_updated", "inspection_approved", "status_completed"].includes(event.event_type));
}

export function vendorCanOperatePickup(
  pickup: { assigned_vendor_id: string | null; status: string },
  vendorId: string,
) {
  return pickup.assigned_vendor_id === vendorId && pickup.status !== "completed";
}

export function vendorCanReviewInspection(
  pickup: { assigned_vendor_id: string | null; status: string },
  inspection: { vendor_id: string | null; status: string } | null,
  vendorId: string,
) {
  return (
    vendorCanOperatePickup(pickup, vendorId) &&
    inspection !== null &&
    inspection.vendor_id === vendorId &&
    inspection.status !== "approved"
  );
}
