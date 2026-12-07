import { sql, db, Sql } from "@elements/app";

export interface ReportRow {
  id: string;
  name: string;
  detail: string;
  color: string;
  seconds: number;
  billableSeconds: number;
  amountCents: number;
}

export interface Report {
  from: string;
  to: string;
  totals: ReportRow;
  unbilledCents: number;
  clients: ReportRow[];
  projects: ReportRow[];
  people: ReportRow[];
}

/**
 * Hours and billable amount in a date range, grouped three ways. Amount is
 * billable time at the project's current rate, invoiced or not.
 */
export function buildReport(from: string, to: string): Report {
  let grouped = (key: Sql, name: Sql, detail: Sql, color: Sql) => db.query<ReportRow>`
      select ${key} as id,
             ${name} as name,
             ${detail} as detail,
             ${color} as color,
             sum(e.seconds)::int as seconds,
             (sum(e.seconds) filter (where e.billable))::int as billableSeconds,
             coalesce(round(sum(e.seconds * p.rateCents / 3600.0) filter (where e.billable)), 0)::int as amountCents
        from timeEntries e
        join projects p on p.id = e.projectId
        join clients c on c.id = p.clientId
        join users u on u.id = e.userId
       where e.workDate between ${from}::date and ${to}::date
         and e.startedAt is null
    group by 1, 2, 3, 4
    order by amountCents desc, seconds desc
  `.all().map((row) => ({ ...row, billableSeconds: row.billableSeconds ?? 0 }));

  let clients = grouped(sql`c.id::text`, sql`c.name`, sql`''`, sql`''`);
  let projects = grouped(sql`p.id::text`, sql`p.name`, sql`c.name`, sql`p.color`);
  let people = grouped(sql`u.id::text`, sql`u.name`, sql`u.role::text`, sql`''`);

  let sum = (field: "seconds" | "billableSeconds" | "amountCents") => clients.reduce((total, row) => total + row[field], 0);

  let unbilled = db.query<{ cents: number }>`
    select coalesce(round(sum(e.seconds * p.rateCents / 3600.0)), 0)::int as cents
      from timeEntries e
      join projects p on p.id = e.projectId
     where e.workDate between ${from}::date and ${to}::date
       and e.billable
       and e.invoiceId is null
       and e.startedAt is null
  `.firstOrThrow();

  return {
    from,
    to,
    totals: { id: "total", name: "Total", detail: "", color: "", seconds: sum("seconds"), billableSeconds: sum("billableSeconds"), amountCents: sum("amountCents") },
    unbilledCents: unbilled.cents,
    clients,
    projects,
    people,
  };
}
