import GlobalLoader from "@/components/common/GlobalLoader";
import { Toaster } from "react-hot-toast";
import "@/styles/globals.css";
const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className="font-poppins antialiased">
        <GlobalLoader>{children}</GlobalLoader>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#000000",
              color: "#fff",
            },
          }}
        />
      </body>
    </html>
  );
};
export default RootLayout;
