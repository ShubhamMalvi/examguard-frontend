
import { useEffect, useState } from "react";

export function useMultipleTabDetection(
  assignmentId: string,
  enabled: boolean,
) {
  const [isDuplicateTab, setIsDuplicateTab] = useState(false);

  useEffect(() => {
    if (
      !enabled ||
      !assignmentId ||
      !("BroadcastChannel" in window)
    ) {
      return;
    }

    const channel = new BroadcastChannel(
      `examguard-exam-${assignmentId}`,
    );

    channel.onmessage = (event) => {
      if (event.data?.type === "PROBE") {
        channel.postMessage({ type: "ALIVE" });
      }

      if (event.data?.type === "ALIVE") {
        setIsDuplicateTab(true);
      }
    };

    const timer = window.setTimeout(() => {
      channel.postMessage({ type: "PROBE" });
    }, 500);

    return () => {
      window.clearTimeout(timer);
      channel.close();
    };
  }, [assignmentId, enabled]);

  return isDuplicateTab;
}
