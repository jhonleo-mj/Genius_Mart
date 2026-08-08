"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { adminForceLogoutSession } from "@/actions/admin-session.actions";
import { ConfirmDialogUI, type ConfirmOptions } from "@/components/ui/confirm-dialog";

export function AdminSessionLogoutButton({ sessionId }: { sessionId: string }) {
  const [pending, startTransition] = useTransition();
  const [dialogOpen, setDialogOpen] = useState(false);

  const confirmOptions: ConfirmOptions = {
    title: "Revoke session?",
    description: "This user will be forcefully logged out immediately. They can sign back in.",
    confirmLabel: "Revoke session",
    cancelLabel: "Cancel",
    variant: "destructive",
  };

  function handleConfirm() {
    setDialogOpen(false);
    startTransition(async () => {
      const result = await adminForceLogoutSession(sessionId);
      if ("error" in result) {
        toast.error(result.error);
        return;
      }
      toast.success("Session revoked");
    });
  }

  return (
    <>
      <ConfirmDialogUI
        open={dialogOpen}
        options={confirmOptions}
        onConfirm={handleConfirm}
        onCancel={() => setDialogOpen(false)}
      />
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={pending}
        onClick={() => setDialogOpen(true)}
      >
        Force logout
      </Button>
    </>
  );
}
