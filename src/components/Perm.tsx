import React from "react";
import { useAuth } from "@/store/useAuth";

export default function Perm(props: { code: string; children: React.ReactNode }) {
  const permissions = useAuth((s) => s.permissions);
  if (!permissions.includes(props.code)) return null;
  return <>{props.children}</>;
}