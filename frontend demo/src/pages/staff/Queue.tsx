import { useState } from "react";
import { Link } from "react-router-dom";
import { btnPrimary } from "../../components/ui";
import { getQueue, updateQueueItem } from "../../lib/queue";

export default function Queue() {
  const [list, setList] = useState(getQueue);

  function setStatus(id: string, status: "in_consultation" | "done") {
    setList(updateQueueItem(id, status));
  }

  return (
    <div>
      <h1 className="mb-6 font-serif text-2xl font-bold">Student queue</h1>
      <ul className="divide-y divide-line border border-line bg-white">
        {list.map((student) => (
          <li
            key={student.id}
            className="flex flex-wrap items-center justify-between gap-3 p-4"
          >
            <div>
              <p className="font-medium">
                {student.name} · {student.fileNo}
              </p>
              <p className="text-sm text-muted">{student.level}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-sm bg-surface px-2 py-1 text-sm font-medium">
                {student.status === "in_consultation"
                  ? "In consultation"
                  : student.status === "done"
                    ? "Seen"
                    : "Waiting"}
              </span>
              {student.status === "waiting" && (
                <button
                  className={btnPrimary}
                  onClick={() => setStatus(student.id, "in_consultation")}
                >
                  Start consultation
                </button>
              )}
              {student.status === "in_consultation" && (
                <button
                  className={btnPrimary}
                  onClick={() => setStatus(student.id, "done")}
                >
                  Mark as seen
                </button>
              )}
              {student.status !== "done" && (
                <Link
                  className={btnPrimary}
                  to={`/staff/record-visit?file=${encodeURIComponent(student.fileNo)}`}
                >
                  Open file / record visit
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
