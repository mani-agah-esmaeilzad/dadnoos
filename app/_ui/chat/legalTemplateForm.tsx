import React from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Button } from '@/app/_ui/components/button'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/app/_ui/components/form'
import { Input } from '@/app/_ui/components/input'
import { Textarea } from '@/app/_ui/components/textarea'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/app/_ui/components/dialog'

export interface FormFieldConfig {
  name: string
  label: string
  placeholder: string
  type: 'text' | 'textarea' | 'number'
  validation: z.ZodType<any, any>
}

export interface LegalTemplate {
  title: string
  description: string
  fields: FormFieldConfig[]
}

interface LegalTemplateFormProps {
  template: LegalTemplate
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Record<string, any>) => void
}

export function LegalTemplateForm({ template, isOpen, onClose, onSubmit }: LegalTemplateFormProps) {
  const formSchema = z.object(
    template.fields.reduce((acc, field) => {
      acc[field.name] = field.validation
      return acc
    }, {} as Record<string, z.ZodType<any, any>>)
  )

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: template.fields.reduce((acc, field) => {
      acc[field.name] = ''
      return acc
    }, {} as Record<string, any>),
  })

  const handleFormSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values)
    form.reset()
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle dir="rtl">{template.title}</DialogTitle>
          <DialogDescription dir="rtl">
            {template.description}
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-4" dir="rtl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[60vh] overflow-y-auto scrollbar scrollbar-dialog pl-3 pr-1">
              {template.fields.map((field) => (
                <FormField
                  key={field.name}
                  control={form.control}
                  name={field.name}
                  render={({ field: formField }) => (
                    <FormItem className={field.type === 'textarea' ? 'md:col-span-2' : ''}>
                      <FormLabel className='text-xs'>{field.label}</FormLabel>
                      <FormControl>
                        {field.type === 'textarea' ? (
                          <Textarea placeholder={field.placeholder} {...formField} />
                        ) : (
                          <Input type={field.type} placeholder={field.placeholder} {...formField} />
                        )}
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={onClose}>
                لغو
              </Button>
              <Button type="submit">ایجاد پیش‌نویس</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
