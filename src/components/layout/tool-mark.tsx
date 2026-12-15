import Image from "next/image";
import type { Tool } from "@/data/stack";

/** Official logo when there is one, a short monogram when there isn't. */
export function ToolMark({ tool }: { tool: Pick<Tool, "logo" | "monogram"> }) {
  return tool.logo ? (
    <Image
      src={`/logos/${tool.logo}.svg`}
      alt=""
      width={22}
      height={22}
      className="tool-logo"
      unoptimized
    />
  ) : (
    <span className="tool-monogram" aria-hidden="true">
      {tool.monogram}
    </span>
  );
}
