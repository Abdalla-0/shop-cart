"use client";

import { ReactNode, useState, useEffect } from "react";
import Lottie from "lottie-react";
import loadingFile from "@/assets/loading.json";

interface Props {
  children: ReactNode;
  delay?: number; // اختياري – تأخير بسيط لإظهار الأنيميشن لو التحميل سريع جدًا
}

const GlobalLoader = ({ children, delay = 300 }: Props) => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => {
      setLoading(false);
    }, delay);

    return () => clearTimeout(timeout);
  }, [delay]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen w-full bg-white">
        <Lottie animationData={loadingFile} className="w-40 h-40" />
      </div>
    );
  }

  return <>{children}</>;
};

export default GlobalLoader;
