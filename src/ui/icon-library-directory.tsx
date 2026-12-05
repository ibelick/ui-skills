import type { IconLibrary } from "../data/icon-libraries";
import DirectoryStars from "./directory-stars";
import IconLibraryActions from "./icon-library-actions";
import { TooltipProvider } from "./tooltip";

type Props = {
  libraries: IconLibrary[];
};

export default function IconLibraryDirectory({ libraries }: Props) {
  return (
    <TooltipProvider>
      <div>
        {libraries.map((library) => {
          const githubOwner = library.githubRepo.split("/")[0] ?? "github";

          return (
            <article
              className="border-line-default flex items-start gap-3 border-b py-4 sm:items-center"
              key={library.name}
            >
              <img
                src={`https://github.com/${githubOwner}.png?size=80`}
                alt=""
                aria-hidden="true"
                width="40"
                height="40"
                loading="lazy"
                decoding="async"
                className="border-line-default bg-fill-subtle size-10 shrink-0 rounded-xl border object-cover"
              />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                  <h2 className="type-body-md text-content-primary truncate font-[450]">
                    <a
                      href={library.websiteUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline"
                    >
                      {library.name}
                    </a>
                  </h2>
                  <DirectoryStars repository={library.githubRepo} />
                </div>
                <p className="type-body-md text-content-secondary truncate">
                  {library.description}
                </p>
              </div>

              <IconLibraryActions
                name={library.name}
                websiteUrl={library.websiteUrl}
                githubUrl={`https://github.com/${library.githubRepo}`}
              />
            </article>
          );
        })}
      </div>
    </TooltipProvider>
  );
}
