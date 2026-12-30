import { TipContainer } from "./styles";

interface TipProps {
  content: React.ReactNode;
  position: "top" | "bottom";
}

export default function Tip({ content, position }: TipProps) {
  return <TipContainer $position={position}>{content}</TipContainer>;
}
