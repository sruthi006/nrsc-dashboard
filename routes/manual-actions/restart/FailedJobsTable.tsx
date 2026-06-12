import { useEffect, useState } from "react";

interface JobOrder {
  jobId: number;
  status: number;
  workOrderId: string;
}

export function FailedJobsTable() {
  const [jobs, setJobs] = useState<JobOrder[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:8080/api/job-orders")
      .then((res) => res.json())
      .then((data) => {
        setJobs(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching jobs:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="holo-panel p-5">
        Loading jobs...
      </div>
    );
  }

  return (
    <div className="holo-panel p-5">
      <h2 className="text-accent uppercase tracking-widest mb-4">
        Failed Jobs
      </h2>

      <table className="w-full">
        <thead>
          <tr>
            <th>WorkOrderId</th>
            <th>JobId</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {jobs.map((job, index) => (
            <tr key={`${job.workOrderId}-${job.jobId}-${index}`}>
              <td>{job.workOrderId}</td>
              <td>{job.jobId}</td>
              <td>
                {job.status === 2
                  ? "FAILED"
                  : job.status === 3
                  ? "SUCCESS"
                  : job.status === 4
                  ? "PENDING"
                  : job.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}