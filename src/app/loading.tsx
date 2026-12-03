import Loader from "@/components/shared/loader";
import StatusPanel from "@/components/shared/status-panel";

export default function Loading() {
  return (
    <StatusPanel>
      <Loader />
    </StatusPanel>
  );
}
