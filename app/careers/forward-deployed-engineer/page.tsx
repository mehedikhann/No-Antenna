import JobPage, { jobMetadata } from "../job-page";
import { jobs } from "../jobs";

const job = jobs.find((j) => j.slug === "forward-deployed-engineer")!;

export const metadata = jobMetadata(job);

export default function Page() {
  return <JobPage job={job} />;
}
