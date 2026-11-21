import { Suspense } from "react";
import DetailClient from "./detail-client";

export default function EnquiryDetailPage() {
  return (
    <Suspense fallback={<div className="p-10">Loading enquiry...</div>}>
      <DetailClient />
    </Suspense>
  );
}
