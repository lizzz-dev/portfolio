import { getHeroFramePaths } from "@/lib/heroFrames";
import { PortfolioClient } from "@/components/PortfolioClient";

export default function HomePage() {
  const framePaths = getHeroFramePaths();
  return <PortfolioClient framePaths={framePaths} />;
}
