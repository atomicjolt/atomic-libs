import { useForm } from "react-hook-form";
import { Form, FormProvider } from "@atomicjolt/forms";

interface Signup {
  username: string;
  email: string;
}

/** Pretends to call an API: the username "admin" is taken. */
async function signUp(data: Signup) {
  await new Promise((resolve) => setTimeout(resolve, 500));
  if (data.username === "admin") {
    return { errors: [{ field: "username" as const, message: "That username is taken" }] };
  }
  return { errors: [] };
}

export function ServerErrorsExample({ onSubmit }: { onSubmit: (data: Signup) => void }) {
  const methods = useForm<Signup>();

  const handleSubmit = async (data: Signup) => {
    const { errors } = await signUp(data);
    // Put each server error on its field; it clears when the field is edited.
    errors.forEach(({ field, message }) => methods.setError(field, { message }));
    if (errors.length === 0) onSubmit(data);
  };

  return (
    <FormProvider {...methods} onSubmit={handleSubmit}>
      <Form.TextInput name="username" label="Username" isRequired="Pick a username" />
      <Form.TextInput name="email" label="Email" type="email" isRequired="Enter your email" />
      <Form.SubmitButton>Sign up</Form.SubmitButton>
    </FormProvider>
  );
}
