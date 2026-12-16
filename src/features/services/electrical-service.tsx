import { ServiceDetail } from "./service-detail";
import { electricalService } from "./electrical";

export function ElectricalService() {
  return <ServiceDetail service={electricalService} />;
}
