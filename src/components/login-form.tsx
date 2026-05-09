import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { signIn } from "@/lib/auth-client";
import { redirect } from "next/navigation";
import { IconBrandGithub, IconBrandGoogle } from "@tabler/icons-react";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"form">) {
  const submitHandler = async (e: any) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const { data, error } = await signIn.email(
      {
        email,
        password,
        callbackURL: "/dashboard",
        rememberMe: false,
      },
      {
        onRequest: (ctx) => {
          console.log("Registering User...");
        },
        onSuccess: (ctx) => {
          //redirect to the dashboard or sign in page

          redirect("/dashboard");
        },
        onError: (ctx) => {
          // display the error message
          alert(ctx.error.message);
        },
      },
    );
  };

  const googleSigninHandler = async () => {
    const data = await signIn.social({
      provider: "google",
    });
    console.log(data);
  };

  return (
    <form
      onSubmit={submitHandler}
      className={cn("flex flex-col gap-6", className)}
      {...props}
    >
      <FieldGroup>
        <div className="flex flex-col items-center gap-1 text-center">
          <h1 className="text-2xl font-bold">Login to your account</h1>
          <p className="text-sm text-balance text-muted-foreground">
            Enter your email below to login to your account
          </p>
        </div>
        <Field>
          <FieldLabel htmlFor="email">Email</FieldLabel>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="m@example.com"
            required
            className="bg-background"
          />
        </Field>
        <Field>
          <div className="flex items-center">
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <a
              href="#"
              className="ml-auto text-sm underline-offset-4 hover:underline"
            >
              Forgot your password?
            </a>
          </div>
          <Input
            id="password"
            name="password"
            type="password"
            required
            className="bg-background"
          />
        </Field>
        <Field>
          <Button type="submit">Login</Button>
        </Field>
        <FieldSeparator>Or continue with</FieldSeparator>
        <Field>
          <Button variant="outline" type="button" onClick={googleSigninHandler}>
            <IconBrandGoogle />
            Login with Google
          </Button>
        </Field>
        <Field>
          <Button variant="outline" type="button">
            <IconBrandGithub />
            Login with GitHub
          </Button>
          <FieldDescription className="px-6 text-center">
            Don't have an account? <a href="/auth/signup">Sign up</a> now!
          </FieldDescription>
        </Field>
      </FieldGroup>
    </form>
  );
}
