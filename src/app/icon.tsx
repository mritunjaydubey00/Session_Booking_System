import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#481D25",
          borderRadius: "6px",
          padding: "6px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "3px",
            width: "16px",
          }}
        >
          <div
            style={{
              height: "2.5px",
              width: "100%",
              backgroundColor: "#FAF8F4",
              borderRadius: "2px",
            }}
          />
          <div
            style={{
              height: "2.5px",
              width: "100%",
              backgroundColor: "#FAF8F4",
              borderRadius: "2px",
            }}
          />
          <div
            style={{
              height: "2.5px",
              width: "65%",
              backgroundColor: "#FAF8F4",
              borderRadius: "2px",
            }}
          />
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
