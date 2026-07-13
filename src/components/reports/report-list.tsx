import ReportCard from "./report-card";

type Props = {
  reports: any[];
};

export default function ReportList({
  reports,
}: Props) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {reports.map((report) => (
        <ReportCard
          key={report.id}
          report={report}
        />
      ))}
    </div>
  );
}