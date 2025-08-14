import { Button } from '@/components/ui/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { PasswordInput } from '@/components/ui/password-input'
import { LoginUserSchema } from '@/schemas/user.schema'
import { useAuth } from '@/context/AuthContext'
import { zodResolver } from '@hookform/resolvers/zod'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { useForm } from 'react-hook-form'
import { toast } from 'react-hot-toast'
import type { z } from 'zod'

type LoginFormData = z.infer<typeof LoginUserSchema>

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  const { login, isLoading } = useAuth()
  const navigate = useNavigate()
  const form = useForm<LoginFormData>({
    resolver: zodResolver(LoginUserSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })
  const { control } = form

  async function onSubmit(data: LoginFormData) {
    try {
      await login(data)
      toast.success('Login realizado com sucesso!')
      navigate({ to: '/home' })
    } catch (error) {
      toast.error('Erro ao fazer login. Verifique suas credenciais.')
      console.error('Erro no login:', error)
    }
  }

  return (
    <main className="min-h-screen px-2 overflow-hidden">
      <div className="w-full max-w-md bg-white/80 rounded-lg p-6 sm:p-8 mx-auto text-center mt-24 mb-8">
        <h4 className="font-bold text-2xl">Economize com o FinanFácil 💸</h4>
        <span className="block mt-4 mb-8">
          Insira suas credenciais para entrar na sua conta
        </span>
        <Form {...form}>
          <form
            className="w-full space-y-4"
            onSubmit={form.handleSubmit(onSubmit)}
          >
            <FormField
              control={control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="Insira seu email"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="text-left" />
                </FormItem>
              )}
            />
            <FormField
              control={control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Senha</FormLabel>
                  <FormControl>
                    <PasswordInput placeholder="Insira sua senha" {...field} />
                  </FormControl>
                  <FormMessage className="text-left" />
                </FormItem>
              )}
            />
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-green-600 hover:bg-green-900 cursor-pointer w-full disabled:opacity-50"
            >
              {isLoading ? 'Entrando...' : 'Entrar'}
            </Button>
            <span className="flex gap-2 justify-center">
              Não possui uma conta?
              <Link
                className="text-green-600 hover:text-green-900"
                to="/register"
              >
                Crie uma agora
              </Link>
            </span>
          </form>
        </Form>
      </div>
    </main>
  )
}
