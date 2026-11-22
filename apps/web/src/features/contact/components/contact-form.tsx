import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { TextAreaField, TextField } from "../../../components/form-fields";
import { useContact } from "../hooks/use-contact";
import { contactSchema, type ContactValues } from "../schemas/contact.schema";

export function ContactForm() {
  const contact = useContact();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const submit = handleSubmit((values) => contact.mutate(values, { onSuccess: () => reset() }));

  return (
    <form className="grid gap-9" noValidate onSubmit={submit}>
      <TextField autoComplete="name" error={errors.name?.message} id="name" label="Your name" placeholder="Abc" {...register("name")} />
      <TextField autoComplete="email" error={errors.email?.message} id="email" label="Email address" placeholder="Abc@def.com" type="email" {...register("email")} />
      <TextField error={errors.subject?.message} id="subject" label="Subject" placeholder="This is an optional" {...register("subject")} />
      <TextAreaField
        error={errors.message?.message}
        id="message"
        label="Message"
        placeholder="Hi! i’d like to ask about"
        rows={4}
        {...register("message")}
      />

      {contact.isSuccess ? (
        <p className="text-fresh" role="status">
          Thanks! Your message has been sent.
        </p>
      ) : null}
      {contact.isError ? (
        <p className="text-danger" role="alert">
          Unable to send your message. Please try again.
        </p>
      ) : null}

      <div>
        <button
          className="h-[55px] w-[237px] rounded-[5px] border border-brand bg-brand text-base text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
          disabled={contact.isPending}
          type="submit"
        >
          {contact.isPending ? "Sending..." : "Submit"}
        </button>
      </div>
    </form>
  );
}
