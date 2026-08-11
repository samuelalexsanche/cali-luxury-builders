"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { useMotionOk } from "@/hooks/use-motion-ok";
import { useScrollProgress } from "@/hooks/use-scroll-progress";

type ParallaxProps = React.ComponentProps<"div"> & {
  /**
   * Intensidad del desplazamiento en px a lo largo de todo el recorrido.
   * Positivo = el elemento se queda atras (fondo). Negativo = se adelanta.
   * Rango sano: -120 a 160. Mas que eso se nota falso.
   */
  speed?: number;
  /** Escala extra al final del recorrido (1 = sin zoom). */
  scaleTo?: number;
  /** Rotacion en grados a lo largo del recorrido. */
  rotate?: number;
  as?: "div" | "span" | "figure";
};

/**
 * Capa con parallax vertical.
 *
 * Solo anima transform (compositor-only), nunca top/margin, para no
 * disparar layout en cada frame. Si el dispositivo es movil o el usuario
 * pidio menos movimiento, renderiza el hijo tal cual: el contenido nunca
 * depende de la animacion para ser legible.
 */
export function Parallax({
  speed = 60,
  scaleTo = 1,
  rotate = 0,
  className,
  style,
  children,
  as: Tag = "div",
  ...props
}: ParallaxProps) {
  const motionOk = useMotionOk();
  const { ref, progress } = useScrollProgress<HTMLDivElement>({
    enabled: motionOk,
  });

  // progress 0..1 -> -0.5..0.5 para que el punto neutro sea el centro del viewport
  const centered = progress - 0.5;
  const translate = motionOk ? centered * speed * -1 : 0;
  const scale = motionOk ? 1 + (scaleTo - 1) * progress : 1;
  const deg = motionOk ? centered * rotate : 0;

  return (
    <Tag
      ref={ref as React.Ref<HTMLDivElement>}
      data-parallax=""
      className={cn("will-change-transform", className)}
      style={{
        transform: motionOk
          ? `translate3d(0, ${translate.toFixed(2)}px, 0) scale(${scale.toFixed(4)}) rotate(${deg.toFixed(2)}deg)`
          : undefined,
        ...style,
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}
