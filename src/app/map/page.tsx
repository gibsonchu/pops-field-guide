import { popsRecords } from "@/data/pops";
import MapExplorer from "@/components/MapExplorer";

export const metadata = {
  title: "Map + List | POPS Field Guide NYC",
};

export default function MapPage() {
  return <MapExplorer records={popsRecords} />;
}
