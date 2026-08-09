import { Field, FieldError, Input, Label } from "@react-workshop/ui/input";
import { Select } from "@react-workshop/ui/select";
import { Textarea } from "@react-workshop/ui/textarea";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import type { CheckoutPayload } from "../../../types/checkout";

const inputClassName = "h-[75px] rounded-[10px] border-muted px-6";

type BillingFormProps = {
  register: UseFormRegister<CheckoutPayload>;
  errors: FieldErrors<CheckoutPayload>;
};

export function BillingForm({ register, errors }: BillingFormProps) {
  return (
    <div className="grid gap-9">
      <h2 className="text-4xl font-semibold">Billing details</h2>

      <div className="grid gap-8 sm:grid-cols-2">
        <Field>
          <Label htmlFor="firstName">First Name</Label>
          <Input
            className={inputClassName}
            id="firstName"
            isInvalid={Boolean(errors.firstName)}
            {...register("firstName", { required: "First name is required" })}
          />
          <FieldError>{errors.firstName?.message}</FieldError>
        </Field>
        <Field>
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            className={inputClassName}
            id="lastName"
            isInvalid={Boolean(errors.lastName)}
            {...register("lastName", { required: "Last name is required" })}
          />
          <FieldError>{errors.lastName?.message}</FieldError>
        </Field>
      </div>

      <Field>
        <Label htmlFor="companyName">Company Name (Optional)</Label>
        <Input className={inputClassName} id="companyName" {...register("companyName")} />
      </Field>

      <Field>
        <Label htmlFor="country">Country / Region</Label>
        <Select
          className={inputClassName}
          id="country"
          isInvalid={Boolean(errors.country)}
          {...register("country", { required: "Country is required" })}
        >
          <option value="">Select a country</option>
          <option value="sri-lanka">Sri Lanka</option>
          <option value="vietnam">Viet Nam</option>
          <option value="united-states">United States</option>
        </Select>
        <FieldError>{errors.country?.message}</FieldError>
      </Field>

      <Field>
        <Label htmlFor="streetAddress">Street address</Label>
        <Input
          className={inputClassName}
          id="streetAddress"
          isInvalid={Boolean(errors.streetAddress)}
          {...register("streetAddress", { required: "Street address is required" })}
        />
        <FieldError>{errors.streetAddress?.message}</FieldError>
      </Field>

      <Field>
        <Label htmlFor="city">Town / City</Label>
        <Input
          className={inputClassName}
          id="city"
          isInvalid={Boolean(errors.city)}
          {...register("city", { required: "Town / City is required" })}
        />
        <FieldError>{errors.city?.message}</FieldError>
      </Field>

      <Field>
        <Label htmlFor="province">Province</Label>
        <Select className={inputClassName} id="province" {...register("province")}>
          <option value="">Select a province</option>
          <option value="western">Western Province</option>
          <option value="central">Central Province</option>
          <option value="southern">Southern Province</option>
        </Select>
      </Field>

      <Field>
        <Label htmlFor="zip">ZIP code</Label>
        <Input
          className={inputClassName}
          id="zip"
          isInvalid={Boolean(errors.zip)}
          {...register("zip", { required: "ZIP code is required" })}
        />
        <FieldError>{errors.zip?.message}</FieldError>
      </Field>

      <Field>
        <Label htmlFor="phone">Phone</Label>
        <Input
          className={inputClassName}
          id="phone"
          isInvalid={Boolean(errors.phone)}
          {...register("phone", { required: "Phone is required" })}
        />
        <FieldError>{errors.phone?.message}</FieldError>
      </Field>

      <Field>
        <Label htmlFor="email">Email address</Label>
        <Input
          className={inputClassName}
          id="email"
          isInvalid={Boolean(errors.email)}
          type="email"
          {...register("email", {
            required: "Email is required",
            pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" }
          })}
        />
        <FieldError>{errors.email?.message}</FieldError>
      </Field>

      <Field>
        <Label htmlFor="additionalInformation">Additional information</Label>
        <Textarea
          className="min-h-[75px] rounded-[10px] border-muted px-6 py-6"
          id="additionalInformation"
          placeholder="Additional information"
          {...register("additionalInformation")}
        />
      </Field>
    </div>
  );
}
