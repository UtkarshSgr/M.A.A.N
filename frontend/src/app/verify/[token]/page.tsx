import React from "react";
import { CertificateVerificationView } from "@/components/features/audit/CertificateVerificationView";
import { fetchCertificateByToken } from "@/lib/api";

export async function generateStaticParams() {
  return [{ token: "demo" }];
}

export default async function CitizenVerificationPage({ params }: { params: { token: string } }) {
  const certData = await fetchCertificateByToken(params.token);
  return <CertificateVerificationView token={params.token} certData={certData} />;
}
