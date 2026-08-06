import React, { useState, useEffect, useRef } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Loader2, KeyRound } from "lucide-react";
import { Header, Field } from "./Shared";

export function ChangePasswordForm() {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const handleChangePassword = async () => {
    if (newPassword.length < 8) {
      toast.error("New password must be at least 8 characters.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    // Strict confirmation prompt before updating password
    const confirmed = window.confirm("Are you sure you want to update your password?");
    if (!confirmed) return;

    setSaving(true);
    try {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) throw error;
      toast.success("Password updated successfully.");
      setNewPassword("");
      setConfirmPassword("");
    } catch {
      toast.error("Password update failed. Please try again.");
    } finally {
      if (mounted.current) setSaving(false);
    }
  };

  return (
    <div className="space-y-5 max-w-md">
      <Header
        title="Change Password"
        desc="Update your admin account password. You will be prompted to confirm before any change is applied."
      />

      <div className="glass rounded-2xl p-5 space-y-4">
        <Field label="New Password">
          <input
            type="password"
            value={newPassword}
            minLength={8}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Min. 8 characters"
            className="w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
          {newPassword.length > 0 && newPassword.length < 8 && (
            <p className="mt-1 text-[11px] text-destructive">
              Password must be at least 8 characters.
            </p>
          )}
        </Field>

        <Field label="Confirm New Password">
          <input
            type="password"
            value={confirmPassword}
            minLength={8}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Repeat new password"
            className="w-full rounded-xl border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
          />
          {confirmPassword.length > 0 && confirmPassword !== newPassword && (
            <p className="mt-1 text-[11px] text-destructive">Passwords do not match.</p>
          )}
        </Field>

        <div className="pt-1 flex justify-end">
          <button
            onClick={handleChangePassword}
            disabled={saving || newPassword.length < 8 || newPassword !== confirmPassword}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <KeyRound className="h-4 w-4" />
            )}
            Update Password
          </button>
        </div>
      </div>

      <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm text-amber-600 dark:text-amber-400">
        <strong>Security note:</strong> A browser confirmation dialog will appear before your
        password is changed. Make sure your new password is at least 8 characters and stored
        securely.
      </div>
    </div>
  );
}
