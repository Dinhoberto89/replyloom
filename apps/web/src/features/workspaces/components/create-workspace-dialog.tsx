import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Button } from "@workspace/ui/components/button"
import { Input } from "@workspace/ui/components/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@workspace/ui/components/form"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@workspace/ui/components/sheet"
import { createWorkspaceSchema  } from "@/lib/schemas"
import type {CreateWorkspaceInput} from "@/lib/schemas";
import { useI18n } from "@/lib/i18n"

export function CreateWorkspaceDialog({
  open,
  onOpenChange,
  onCreate,
  pending,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreate: (name: string) => void
  pending?: boolean
}) {
  const { t } = useI18n()
  const form = useForm<CreateWorkspaceInput>({
    resolver: zodResolver(createWorkspaceSchema),
    defaultValues: { name: "" },
  })

  function onSubmit(data: CreateWorkspaceInput) {
    onCreate(data.name)
    form.reset()
  }

  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next)
        if (!next) form.reset()
      }}
    >
      <SheetContent side="right">
        <SheetHeader>
          <SheetTitle>{t("Create a new workspace")}</SheetTitle>
          <SheetDescription>
            {t(
              "A fresh workspace with its own sessions, contacts and team — you'll be its owner and it becomes your active workspace right away."
            )}
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4 px-6 py-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{t("Workspace name")}</FormLabel>
                  <FormControl>
                    <Input
                      id="workspace-name"
                      placeholder={t("e.g. Acme Support")}
                      autoFocus
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <SheetFooter>
              <Button type="submit" disabled={pending}>
                {pending ? t("Creating…") : t("Create workspace")}
              </Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  )
}
