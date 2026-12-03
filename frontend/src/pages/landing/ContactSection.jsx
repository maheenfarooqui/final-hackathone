import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { Mail } from "lucide-react";
import Input from "../../components/ui/Input";
import Textarea from "../../components/ui/Textarea";
import Button from "../../components/ui/Button";
import Alert from "../../components/ui/Alert";
import Card from "../../components/ui/Card";
import { contactSchema } from "../../validations/auth.schema";
import { contactService } from "../../services/contact.service";
import { getErrorMessage } from "../../lib/api";
import { site } from "../../config/site";

export default function ContactSection() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", phone: "", email: "", message: "" },
  });

  const mutation = useMutation({
    mutationFn: contactService.send,
    onSuccess: () => {
      toast.success("Message sent. We will reply by email.");
      reset();
    },
  });

  return (
    <section id="contact" className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Questions before you start?</h2>
          <p className="mt-4 max-w-md leading-relaxed text-muted">
            Send us a message and the admin will get it in their inbox. You can also write to us directly.
          </p>
          <a href={`mailto:${site.email}`} className="mt-6 inline-flex items-center gap-2.5 font-bold text-navy-800 hover:underline">
            <Mail className="size-5" aria-hidden="true" />
            {site.email}
          </a>
        </div>

        <Card className="p-6 ring-1 ring-mist-200 sm:p-8">
          <form onSubmit={handleSubmit((v) => mutation.mutate(v))} noValidate className="space-y-5">
            {mutation.isError && <Alert>{getErrorMessage(mutation.error, "Could not send your message.")}</Alert>}

            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="Name" autoComplete="name" error={errors.name?.message} {...register("name")} />
              <Input label="Phone" type="tel" autoComplete="tel" placeholder="0300 1234567" error={errors.phone?.message} {...register("phone")} />
            </div>
            <Input label="Email" type="email" autoComplete="email" error={errors.email?.message} {...register("email")} />
            <Textarea label="Message" placeholder="How can we help?" error={errors.message?.message} {...register("message")} />

            <Button type="submit" size="lg" className="w-full sm:w-auto" loading={mutation.isPending}>
              {mutation.isPending ? "Sending" : "Send message"}
            </Button>
          </form>
        </Card>
      </div>
    </section>
  );
}
