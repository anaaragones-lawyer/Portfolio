import { LanguageProvider } from "@/components/LanguageProvider";
import Home from "@/components/Home";

export default function Page() {
  return (
    <LanguageProvider>
      <Home />
    </LanguageProvider>
  );
}
