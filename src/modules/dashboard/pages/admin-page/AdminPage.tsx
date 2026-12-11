import { useAdvice } from './hooks/useAdvice'

const AdminPage = () => {
  const { data: advice, isPending } = useAdvice()

  return (
    <section className="flex h-full flex-1 flex-col justify-center gap-6 p-6">
      <h1 className="sr-only">Admin</h1>
      {isPending ? (
        <p
          role="status"
          className="text-copy-body text-text-primary-default">
          Loading...
        </p>
      ) : advice ? (
        <blockquote className="flex flex-col gap-0.5">
          <p className="text-heading-h4 font-bold text-text-primary-default">{`"${advice.advice}"`}</p>
          <p className="text-copy-body text-text-primary-default">{`Advice Number ${advice.id}`}</p>
        </blockquote>
      ) : (
        <p
          role="alert"
          className="text-copy-body text-text-primary-default">
          Failed to load advice
        </p>
      )}
    </section>
  )
}

export default AdminPage
