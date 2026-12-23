"use client";

import { useState } from "react";
import { Activity } from "@/components/issues/detail/activity";
import { AskPanel } from "@/components/issues/detail/ask-panel";
import { Cause } from "@/components/issues/detail/cause";
import { DetailHeader } from "@/components/issues/detail/detail-header";
import { Explanation } from "@/components/issues/detail/explanation";
import { IssueMissing } from "@/components/issues/detail/issue-missing";
import { LeadUp } from "@/components/issues/detail/lead-up";
import { Reach } from "@/components/issues/detail/reach";
import { SideRail } from "@/components/issues/detail/side-rail";
import { StackTrace } from "@/components/issues/detail/stack-trace";
import { useIssues } from "@/components/issues/issues-provider";
import { ISSUE_DETAILS } from "@/lib/mock/issue-details";

export function IssueDetailView({ id }: { id: string }) {
  const { issues } = useIssues();
  const [isAsking, setIsAsking] = useState(false);
  const issue = issues.find((item) => item.id === id);
  const detail = ISSUE_DETAILS[id];
  if (!issue) return <IssueMissing />;

  return (
    <div className="mx-auto max-w-300">
      <DetailHeader issue={issue} onAsk={() => setIsAsking(true)} />
      <div className="mt-7">
        <Explanation issue={issue} detail={detail} />
      </div>
      <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:grid-rows-[auto_1fr] xl:grid-cols-[minmax(0,1fr)_21rem]">
        <div className="min-w-0 space-y-10">
          <Cause detail={detail} />
          <StackTrace title={issue.title} stack={detail.stack} />
        </div>
        {/* beside both halves on a wide screen, between them on a phone */}
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <SideRail issue={issue} detail={detail} />
        </div>
        <div className="min-w-0 space-y-10">
          <LeadUp breadcrumbs={detail.breadcrumbs} />
          <Reach detail={detail} />
          <Activity issue={issue} history={detail.history} />
        </div>
      </div>
      <AskPanel open={isAsking} onOpenChange={setIsAsking} issue={issue} detail={detail} />
    </div>
  );
}
