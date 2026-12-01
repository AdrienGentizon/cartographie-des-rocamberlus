import { Metadata } from "next";

import LegalPage from "@/components/Pages/LegalPage";

import env from "../../utils/env";

export const metadata: Metadata = {
  alternates: {
    canonical: `${env().BASE_URL}/legal`,
  },
};

export default function Legal() {
  return <LegalPage />;
}
