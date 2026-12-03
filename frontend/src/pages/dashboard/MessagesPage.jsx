import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Mail, Phone } from "lucide-react";
import toast from "react-hot-toast";
import PageHeader from "../../components/common/PageHeader";
import { QueryError } from "../../components/common/QueryState";
import Card from "../../components/ui/Card";
import Select from "../../components/ui/Select";
import Badge from "../../components/ui/Badge";
import EmptyState from "../../components/ui/EmptyState";
import Skeleton from "../../components/ui/Skeleton";
import { contactService } from "../../services/contact.service";
import { getErrorMessage } from "../../lib/api";
import { queryKeys } from "../../lib/queryKeys";
import { formatDate } from "../../lib/format";

const STATUSES = ["NEW", "CONTACTED", "RESOLVED"];

export default function MessagesPage() {
  const queryClient = useQueryClient();
  const { data, isPending, isError, error, refetch } = useQuery({ queryKey: queryKeys.contacts, queryFn: contactService.all });

  const mutation = useMutation({
    mutationFn: ({ id, status }) => contactService.updateStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.contacts });
      toast.success("Message status updated");
    },
    onError: (err) => toast.error(getErrorMessage(err, "Could not update the status")),
  });

  return (
    <div>
      <PageHeader title="Messages" description="Questions sent from the contact form on the website." />

      {isError ? (
        <QueryError error={error} onRetry={refetch} />
      ) : isPending ? (
        <Skeleton className="h-72" />
      ) : data.length === 0 ? (
        <Card>
          <EmptyState icon={Mail} title="No messages yet" text="When someone uses the contact form, their message shows up here." />
        </Card>
      ) : (
        <ul className="grid gap-5 lg:grid-cols-2">
          {data.map((c) => (
            <li key={c._id}>
              <Card className="h-full p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-navy-900">{c.name}</h3>
                    <p className="text-xs text-muted">{formatDate(c.createdAt)}</p>
                  </div>
                  <Badge status={c.status} />
                </div>

                <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-ink">{c.message}</p>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
                  <a href={`mailto:${c.email}`} className="inline-flex items-center gap-1.5 hover:text-navy-900 hover:underline">
                    <Mail className="size-4" aria-hidden="true" />
                    {c.email}
                  </a>
                  <a href={`tel:${c.phone}`} className="inline-flex items-center gap-1.5 hover:text-navy-900 hover:underline">
                    <Phone className="size-4" aria-hidden="true" />
                    {c.phone}
                  </a>
                </div>

                <Select
                  aria-label={`Status of message from ${c.name}`}
                  value={c.status}
                  onChange={(e) => mutation.mutate({ id: c._id, status: e.target.value })}
                  disabled={mutation.isPending}
                  className="mt-4 w-44"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </Select>
              </Card>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
