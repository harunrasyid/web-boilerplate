import Image from './assets/happy-coding.gif'
import { IMPORTANT_RESOURCE } from './constants/data'

const SummaryPage = () => {
  return (
    <section className="flex h-full flex-col justify-center gap-4 p-6">
      <img
        src={Image}
        alt="Squidward watching SpongeBob and Patrick outside"
        className="h-auto w-80 rounded-100"
      />

      <div className="flex flex-col gap-1">
        <h1 className="text-heading-h4 font-bold text-text-primary-default">
          Happy Coding!
        </h1>
        <p className="text-copy-body text-text-default-body">
          Congratulations on successfully setting up the web boilerplate! We're
          thrilled to have you on board. This boilerplate is designed to give
          you a head start in building amazing web applications. Remember to
          always refer to the <code>README.md</code> file for detailed
          instructions on project setup, development workflows, and deployment.
          For UI primitives and styling, use the local design-system tokens
          (Product A/B/C themes) and vendored shadcn components. Happy coding!
        </p>
      </div>

      <section className="flex flex-col gap-1">
        <h2 className="text-heading-h6 font-bold text-text-default-heading">
          Important Resources
        </h2>
        <ul>
          {IMPORTANT_RESOURCE.map((resource) => (
            <li key={resource.url}>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text-primary-default underline transition-colors hover:text-text-primary-default-hover">
                {resource.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </section>
  )
}

export default SummaryPage
