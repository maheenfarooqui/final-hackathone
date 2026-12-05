import AppRoutes from "./routes/AppRoutes";
import ScrollToTop from "./components/common/ScrollToTop";
import ChatWidget from "./components/chat/ChatWidget";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <AppRoutes />
       <ChatWidget />
    </>
  );
}
