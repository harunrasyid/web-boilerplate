/**
 * Button demo using vendored shadcn primitives and semantic design tokens.
 */
import { Button } from '@/shared/vendors/shadcn/components/ui/button'

const RegisterPage = () => {
  return (
    <section className="flex h-full flex-1 flex-col items-center justify-center text-text-default-heading">
      <h1 className="text-heading-h4 font-bold text-text-primary-default">
        Register Page
      </h1>
      <Button
        variant="default"
        type="button">
        Click me!
      </Button>
    </section>
  )
}

export default RegisterPage
