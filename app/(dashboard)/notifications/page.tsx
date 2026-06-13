import React from "react";
import { Button } from "@/components/ui/button";
import { RiCheckLine } from "@remixicon/react";
import { Badge } from "@/components/ui/badge";
import NotifCard from "@/components/notif-card";
import { Separator } from "@/components/ui/separator";
import { notifications } from "@/data/mock-data";

export default function NotificationsPage() {
  const unread = notifications.filter((n) => !n.read);
  const read = notifications.filter((n) => n.read);
  return (
    <main>
      <div></div>
    </main>
  );
}
