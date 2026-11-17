import { cn } from "../../lib/cn";

const Skeleton = ({ className }: { className?: string }) => (
  <div aria-hidden="true" className={cn("animate-pulse rounded-md bg-ink/5", className)} />
);

export default Skeleton;
