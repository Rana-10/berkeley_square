"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

type AdminAppointment = {
  id: number;
  reference: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  received_at: string;
};

export default function AdminAppointmentsPage() {
  const [appointments, setAppointments] = useState<AdminAppointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetch("/api/admin/appointments", { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unable to load appointments.");
        setAppointments(await response.json());
      })
      .catch((error: unknown) => {
        setMessage(error instanceof Error ? error.message : "Unable to load appointments.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <p className="eyebrow">Admin</p>
      <h1 className="mt-2 text-3xl font-bold">Appointment Requests</h1>
      {message && <p className="mt-4 text-sm text-red-700">{message}</p>}

      <div className="mt-8 divide-y divide-theme-border border-y border-theme-border">
        {loading ? (
          <Notice>Loading appointments.</Notice>
        ) : appointments.length === 0 ? (
          <Notice>No appointment requests submitted yet.</Notice>
        ) : (
          appointments.map((appointment) => (
            <article key={appointment.id} className="py-5">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="font-bold">{appointment.name}</h2>
                  <p className="mt-1 text-sm text-theme-muted">{appointment.service}</p>
                  <p className="mt-1 text-sm text-theme-secondary">
                    <a href={`mailto:${appointment.email}`} className="hover:underline">{appointment.email}</a>
                    {" · "}
                    <a href={`tel:${appointment.phone}`} className="hover:underline">{appointment.phone}</a>
                  </p>
                  <p className="mt-1 text-xs text-theme-muted">{appointment.reference} - {formatDate(appointment.received_at)}</p>
                </div>
                <a
                  href={`/api/admin/appointments/${appointment.id}/pdf`}
                  className="inline-flex items-center gap-2 border border-legacy-red/40 px-4 py-2 text-xs font-bold uppercase text-legacy-red transition hover:border-legacy-red hover:bg-legacy-red/20"
                >
                  <Download size={14} />
                  Download PDF
                </a>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
}

function Notice({ children }: { children: React.ReactNode }) {
  return <p className="py-8 text-theme-muted">{children}</p>;
}

function formatDate(value: string) {
  return new Date(value).toLocaleString();
}
