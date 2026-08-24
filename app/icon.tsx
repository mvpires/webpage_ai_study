import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050505",
          border: "1px solid #3b82f6",
          borderRadius: 6,
          color: "#3b82f6",
          fontSize: 16,
          fontWeight: 700,
          fontFamily: "monospace",
        }}
      >
        JD
      </div>
    ),
    { ...size }
  );
}
