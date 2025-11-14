"use client";
import CardStack from "@/components/CardStack";
import Button3D from "@/components/Button3D";

export default function Home() {
  return (
    <div className="h-screen w-screen relative flex flex-col gap-40 items-center justify-center overflow-hidden">
      {/* Calming gradient background */}
      <div className="absolute inset-0 bg-linear-to-br from-indigo-100 via-purple-50 to-pink-100" />

      {/* Smooth animated radial gradients */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 15% 20%, rgba(139, 92, 246, 0.15) 0%, transparent 40%),
            radial-gradient(circle at 85% 30%, rgba(236, 72, 153, 0.12) 0%, transparent 45%),
            radial-gradient(circle at 50% 80%, rgba(59, 130, 246, 0.18) 0%, transparent 50%),
            radial-gradient(circle at 70% 60%, rgba(167, 139, 250, 0.1) 0%, transparent 35%)
          `,
        }}
      />

      {/* Subtle noise texture */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col gap-40 items-center justify-center">
        <CardStack />
        <Button3D onClick={() => console.log("Button clicked!")}>
          Click Me
        </Button3D>
        <Button3D onClick={() => console.log("Hover me!")}>
          Hover Effect
        </Button3D>
      </div>
    </div>
  );
}
