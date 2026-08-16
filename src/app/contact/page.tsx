import { getSiteSettings } from "@/actions/settings";
import ContactClient from "@/components/contact/ContactClient";

export const metadata = {
  title: "Contact | Brifford Photography",
  description: "Get in touch with Brifford Photography for your next project.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return <ContactClient settings={settings} />;
}
