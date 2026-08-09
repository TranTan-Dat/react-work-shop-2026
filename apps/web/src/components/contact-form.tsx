import { Field, FieldError, Input, Label } from "@react-workshop/ui/input";
import { Textarea } from "@react-workshop/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { postContact } from "../api/contact";
import type { ContactPayload } from "../types/contact";

const inputClassName = "h-[54px] rounded-[10px] border-muted px-6";

export function ContactForm() {
  const form = useForm<ContactPayload>({
    defaultValues: { name: "", email: "", subject: "", message: "" }
  });

  const contactMutation = useMutation({ mutationFn: postContact });

  return (
    <form
      className="grid gap-9"
      noValidate
      onSubmit={form.handleSubmit((values) => {
        contactMutation.mutate(values, {
          onSuccess: () => form.reset()
        });
      })}
    >
      <Field>
        <Label htmlFor="name">Your name</Label>
        <Input
          className={inputClassName}
          id="name"
          isInvalid={Boolean(form.formState.errors.name)}
          placeholder="Abc"
          {...form.register("name", { required: "Name is required" })}
        />
        <FieldError>{form.formState.errors.name?.message}</FieldError>
      </Field>

      <Field>
        <Label htmlFor="email">Email address</Label>
        <Input
          className={inputClassName}
          id="email"
          isInvalid={Boolean(form.formState.errors.email)}
          placeholder="abc@def.com"
          type="email"
          {...form.register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" }
          })}
        />
        <FieldError>{form.formState.errors.email?.message}</FieldError>
      </Field>

      <Field>
        <Label htmlFor="subject">Subject</Label>
        <Input
          className={inputClassName}
          id="subject"
          placeholder="This is optional"
          {...form.register("subject")}
        />
      </Field>

      <Field>
        <Label htmlFor="message">Message</Label>
        <Textarea
          className="min-h-[120px] rounded-[10px] border-muted px-6 py-4"
          id="message"
          isInvalid={Boolean(form.formState.errors.message)}
          placeholder="Hi, I would like to ask about"
          {...form.register("message", { required: "Message is required" })}
        />
        <FieldError>{form.formState.errors.message?.message}</FieldError>
      </Field>

      <button
        className="w-fit bg-brand px-14 py-4 font-semibold text-white hover:bg-[#9d7626] disabled:opacity-50"
        disabled={contactMutation.isPending}
        type="submit"
      >
        {contactMutation.isPending ? "Sending..." : "Submit"}
      </button>

      {contactMutation.isSuccess ? (
        <p className="text-fresh">Your message has been sent successfully.</p>
      ) : null}
      {contactMutation.isError ? (
        <p className="text-danger">Something went wrong. Please try again.</p>
      ) : null}
    </form>
  );
}
