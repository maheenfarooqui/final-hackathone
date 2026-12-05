import AppRoutes from "./routes/AppRoutes";
import ScrollToTop from "./components/common/ScrollToTop";
import ChatWidget from "./components/chat/ChatWidget";
import WhatsAppButton from "./components/common/WhatsAppButton";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <AppRoutes />
      <WhatsAppButton />
      <ChatWidget />
    </>
  );
}
