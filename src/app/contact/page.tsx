import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { WholesaleContactSection } from "@/components/sections/WholesaleContactSection";
import { WholesaleFaqSection } from "@/components/sections/WholesaleFaqSection";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Contact & FAQs — Shah & Son LLC Amazon Wholesale",
  description:
    "Open an authorized US Amazon wholesale account with Shah & Son LLC. Contact Bilal Qureshi at info@shahandsonllc.com or +966 59 540 5624.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <main className="flex flex-1 flex-col pt-6">
        <WholesaleContactSection />
        <WholesaleFaqSection showContactCta={false} />
      </main>
      <Footer />
    </div>
  );
}
