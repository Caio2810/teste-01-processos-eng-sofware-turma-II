import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { StudentList } from "@/components/student-list"
import { AddStudentDialog } from "@/components/add-student-dialog"
import { Button } from "@/components/ui/button"
import { GraduationCap, LogOut } from "lucide-react"

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b bg-background">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-6 w-6 text-primary" />
            <h1 className="text-xl font-bold">Gerenciamento de Alunos</h1>
          </div>
          <div className="flex items-center gap-4">
            <p className="text-sm text-muted-foreground">{user.email}</p>
            <form action="/auth/signout" method="post">
              <Button variant="ghost" size="sm" type="submit">
                <LogOut className="mr-2 h-4 w-4" />
                Sair
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="container mx-auto p-6">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Alunos</h2>
            <p className="text-muted-foreground">Gerencie seus registros de alunos</p>
          </div>
          <AddStudentDialog userId={user.id} />
        </div>

        <StudentList userId={user.id} />
      </main>
    </div>
  )
}
