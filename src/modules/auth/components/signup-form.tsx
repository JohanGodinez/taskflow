import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Link } from "react-router-dom"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { useAuthMutations } from "../hooks/useAuthMutations"

const signupSchema = z
  .object({
    name: z.string().min(1, { message: "El nombre es obligatorio." }),
    userName: z.string().min(1, { message: "El nombre de usuario es obligatorio." }),
    email: z.string().email({ message: "Por favor, introduce un email válido." }),
    password: z
      .string()
      .min(8, { message: "La contraseña debe tener al menos 8 caracteres." }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Las contraseñas no coinciden.",
    path: ["confirmPassword"],
  })

type SignupFormValues = z.infer<typeof signupSchema>

export function SignupForm({ ...props }: React.ComponentProps<typeof Card>) {
  const { registerMutation } = useAuthMutations()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  })

  const onSubmit = (data: SignupFormValues) => {
    const { confirmPassword, ...credentials } = data
    registerMutation.mutate(credentials)
  }

  return (
    <Card {...props}>
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
        <CardDescription>
          Enter your information below to create your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor='name'>Full Name</FieldLabel>
              <Input
                id='name'
                type='text'
                placeholder='John Doe'
                {...register('name')}
              />
              {errors.name && (
                <FieldDescription className='text-red-500'>
                  {errors.name.message}
                </FieldDescription>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor='username'>Username</FieldLabel>
              <Input
                id='username'
                type='text'
                placeholder='johndoe'
                {...register('userName')}
              />
              {errors.userName && (
                <FieldDescription className='text-red-500'>
                  {errors.userName.message}
                </FieldDescription>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor='email'>Email</FieldLabel>
              <Input
                id='email'
                type='email'
                placeholder='m@example.com'
                {...register('email')}
              />
              {errors.email && (
                <FieldDescription className='text-red-500'>
                  {errors.email.message}
                </FieldDescription>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor='password'>Password</FieldLabel>
              <Input
                id='password'
                type='password'
                {...register('password')}
              />
              {errors.password && (
                <FieldDescription className='text-red-500'>
                  {errors.password.message}
                </FieldDescription>
              )}
            </Field>
            <Field>
              <FieldLabel htmlFor='confirm-password'>
                Confirm Password
              </FieldLabel>
              <Input
                id='confirm-password'
                type='password'
                {...register('confirmPassword')}
              />
              {errors.confirmPassword && (
                <FieldDescription className='text-red-500'>
                  {errors.confirmPassword.message}
                </FieldDescription>
              )}
            </Field>
            {registerMutation.isError && (
              <FieldDescription className='text-red-500'>
                {registerMutation.error.message}
              </FieldDescription>
            )}
            {registerMutation.isSuccess && (
              <FieldDescription className='text-green-500'>
                ¡Registro exitoso! Por favor, revisa tu email para verificar tu
                cuenta.
              </FieldDescription>
            )}
            <FieldGroup>
              <Field>
                <Button
                  type='submit'
                  disabled={registerMutation.isPending}
                >
                  {registerMutation.isPending
                    ? 'Creating account...'
                    : 'Create Account'}
                </Button>
                <Button
                  variant='outline'
                  type='button'
                >
                  Sign up with Google
                </Button>
                <FieldDescription className='px-6 text-center'>
                  Already have an account?{' '}
                  <Link
                    to='/login'
                    className='underline-offset-4 hover:underline'
                  >
                    Sign in
                  </Link>
                </FieldDescription>
              </Field>
            </FieldGroup>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  );
}
