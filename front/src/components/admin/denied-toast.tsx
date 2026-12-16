"use client";

import { useEffect, useRef } from "react";
import { useToast } from "@/components/ui/admin";

/** One-shot error toast for `/admin?denied=1` (insufficient role). */
export function DeniedToast({ message }: { message: string }) {
  const { toast } = useToast();
  const shown = useRef(false);

  useEffect(() => {
    if (shown.current) return;
    shown.current = true;
    toast({ title: message, variant: "error" });
  }, [message, toast]);

  return null;
}
