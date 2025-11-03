"use client";
import loadingFile from "../assets/loading.json";
import Lottie from "lottie-react";
const Loading = () => {
  return (
    <Lottie
      animationData={loadingFile}
      style={{ maxHeight: "100vh", width: "300px" }}
    />
  );
};

export default Loading;
