"use client";

import { usePathname, useRouter } from "next/navigation";
import { TenantLogo } from "@/components/BrandLogos";
import { IconBell, IconMenu } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/lib/auth-context";
import { useSidebarUi } from "@/lib/sidebar-context";
import { api, OpsAlert, TenantOrg } from "@/lib/api";
import { useEffect, useRef, useState } from "react";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/users": "Admin Users",
  "/tenants": "Organizations",
  "/riders": "Riders",
  "/customers": "Riders",
  "/plans": "Rental Plans",
  "/audit": "Audit trail",
  "/kyc": "KYC Review",
  "/breakdowns": "Breakdowns",
  "/service": "Service",
  "/hubs": "Rental Hubs",
  "/vehicles": "Vehicles",
  "/track": "Track Vehicle",
  "/bookings": "Bookings",
  "/rides": "Active Rides",
  "/promotions": "Promotions",
  "/finance": "Finance",
  "/reports": "Reports",
  "/iot": "IoT Devices",
  "/support": "Support",
  "/stations": "Charging stations",
  "/engagement": "Engagement",
  "/integrations": "Integrations",
  "/branding": "Branding",
};

export function AdminHeader() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();
  const { hidden, toggle } = useSidebarUi();
  const title = Object.entries(titles).find(([path]) => pathname.startsWith(path))?.[1] ?? "Admin";
  const [tenants, setTenants] = useState<TenantOrg[]>([]);
  const [tenantId, setTenantId] = useState("");
  const [alerts, setAlerts] = useState<OpsAlert[]>([]);
  const [unread, setUnread] = useState(0);
  const [openAlerts, setOpenAlerts] = useState(false);
  const alertRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (user?.role !== "SuperAdmin") return;
    setTenantId(localStorage.getItem("adminTenantId") ?? "");
    api.tenants().then((r) => setTenants(r.items)).catch(() => {});
  }, [user?.role]);

  useEffect(() => {
    if (!user) return;
    let cancelled = false;
    const load = () =>
      api.opsAlerts().then((r) => {
        if (cancelled) return;
        setAlerts(r.items);
        setUnread(r.unreadCount);
      }).catch(() => {});
    load();
    const timer = setInterval(load, 15000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [user, tenantId]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (alertRef.current && !alertRef.current.contains(event.target as Node)) setOpenAlerts(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header className="sticky top-0 z-10 flex min-h-16 items-center justify-between gap-4 border-b border-border bg-white/90 px-4 py-2 backdrop-blur-md lg:px-8">
      <div className="flex min-w-0 items-center gap-4">
        <Button
          type="button"
          variant="ghost"
          className="px-2"
          title={hidden ? "Show menu" : "Hide menu"}
          onClick={toggle}
        >
          <IconMenu className="h-5 w-5" />
        </Button>
        <div className="hidden min-w-0 sm:block">
          <p className="text-xs font-medium uppercase tracking-wide text-text-muted">
            {user?.role === "SuperAdmin" ? "MoventraX" : user?.tenantName || "Company portal"}
          </p>
          <h2 className="truncate text-lg font-semibold text-text-primary">{title}</h2>
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-3">
        {user?.role !== "SuperAdmin" ? <TenantLogo size="sm" label={false} fallback /> : null}
        {user?.role === "SuperAdmin" && tenantId ? (
          <TenantLogo
            size="sm"
            label={false}
            slug={tenants.find((t) => t.id === tenantId)?.slug}
          />
        ) : null}
        {user?.role === "SuperAdmin" && tenants.length > 0 && (
          <label className="flex items-center gap-2 text-xs text-text-muted">
            Working in
          <select
            className="max-w-[180px] rounded-lg border border-border bg-white px-2 py-1.5 text-xs"
            value={tenantId}
            onChange={(e) => {
              const value = e.target.value;
              setTenantId(value);
              if (value) localStorage.setItem("adminTenantId", value);
              else localStorage.removeItem("adminTenantId");
              window.location.reload();
            }}
          >
            <option value="">All tenants</option>
            {tenants.filter((t) => t.kind !== "Parent").map((t) => (
              <option key={t.id} value={t.id}>{t.name}{t.status === "Archived" ? " (archived)" : ""}</option>
            ))}
          </select>
          </label>
        )}
        {user && (
          <>
            <div className="relative" ref={alertRef}>
              <Button
                type="button"
                variant="ghost"
                className="relative px-2"
                title="Service and breakdown requests"
                onClick={() => setOpenAlerts((open) => !open)}
              >
                <IconBell className="h-5 w-5" />
                {unread > 0 ? (
                  <span className="absolute -right-0.5 -top-0.5 min-w-4 rounded-full bg-red-600 px-1 text-[10px] font-semibold leading-4 text-white">
                    {unread > 99 ? "99+" : unread}
                  </span>
                ) : null}
              </Button>
              {openAlerts ? (
                <div className="absolute right-0 z-20 mt-2 w-[22rem] max-w-[90vw] rounded-xl border border-border bg-white p-2 shadow-lg">
                  <div className="mb-2 flex items-center justify-between px-2">
                    <p className="text-sm font-semibold">Requests</p>
                    {unread > 0 ? (
                      <button
                        type="button"
                        className="text-xs text-text-muted hover:text-text-primary"
                        onClick={() => {
                          api.markAllOpsAlertsRead().then((r) => {
                            setAlerts(r.items);
                            setUnread(r.unreadCount);
                          }).catch(() => {});
                        }}
                      >
                        Mark all read
                      </button>
                    ) : null}
                  </div>
                  {alerts.length === 0 ? (
                    <p className="px-2 py-6 text-center text-sm text-text-secondary">No service or breakdown requests yet.</p>
                  ) : (
                    <ul className="max-h-80 overflow-y-auto">
                      {alerts.map((alert) => (
                        <li key={alert.id}>
                          <button
                            type="button"
                            className={`w-full rounded-lg px-2 py-2 text-left hover:bg-slate-50 ${alert.read ? "" : "bg-blue-50/70"}`}
                            onClick={() => {
                              api.markOpsAlertRead(alert.id).catch(() => {});
                              setAlerts((rows) => rows.map((row) => (row.id === alert.id ? { ...row, read: true } : row)));
                              setUnread((count) => Math.max(0, count - (alert.read ? 0 : 1)));
                              setOpenAlerts(false);
                              router.push(alert.href || (alert.kind === "Breakdown" ? "/breakdowns" : "/service"));
                            }}
                          >
                            <p className="text-sm font-medium text-text-primary">{alert.title}</p>
                            <p className="line-clamp-2 text-xs text-text-secondary">{alert.body}</p>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null}
            </div>
            <div className="hidden text-right md:block">
              <p className="text-sm font-medium text-text-primary">{user.fullName}</p>
              <p className="text-xs text-text-secondary">{user.role}{user.role === "SuperAdmin" ? " · MoventraX" : user.tenantName ? ` · ${user.tenantName}` : ""}</p>
            </div>
            <Button variant="ghost" className="text-xs" onClick={() => { logout(); router.replace("/login"); }}>
              Logout
            </Button>
          </>
        )}
      </div>
    </header>
  );
}
