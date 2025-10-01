import { Button } from "@/components/ui/button"
import { GraduationCap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-background to-muted/40 p-6">
      <div className="mx-auto max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="rounded-full bg-primary/10 p-6">
            <GraduationCap className="h-16 w-16 text-primary" />
          </div>
        </div>
        <h1 className="mb-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Sistema de Gerenciamento de Alunos
        </h1>
        <p className="mb-8 text-pretty text-lg text-muted-foreground">
          Gerencie seus alunos de forma eficiente com nossa plataforma abrangente. Acompanhe informações dos alunos,
          notas e muito mais em um único local centralizado.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild size="lg">
            <Link href="/auth/login">Entrar</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/auth/sign-up">Cadastrar</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
