import type { FlowTabId } from "@/lib/landing/flow";
import { DetailMock } from "./detail-mock";
import { IssuesMock } from "./issues-mock";
import { MetricsMock } from "./metrics-mock";
import { ProjectsMock } from "./projects-mock";
import { SetupMock } from "./setup-mock";

export const MOCKS: Record<FlowTabId, React.ComponentType> = {
  issues: IssuesMock,
  detail: DetailMock,
  metrics: MetricsMock,
  setup: SetupMock,
  projects: ProjectsMock,
};
