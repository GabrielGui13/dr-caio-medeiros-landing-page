import { IconAward, IconHeart } from "@/components/icons";
import { homeContent } from "@/lib/content/home";

const icons = { award: IconAward, heart: IconHeart };

export function Credentials() {
  return (
    <section
      aria-label="Credenciais"
      className="mx-auto max-w-[1440px] px-6 pb-12 md:px-8 lg:px-24 lg:pb-24"
    >
      <ul
        role="list"
        className="flex flex-col border-t-2 border-b border-primary border-b-primary lg:flex-row"
      >
        {homeContent.credentials.map((item) => {
          const Icon = icons[item.icon];
          return (
            <li
              key={item.title}
              className="flex flex-1 gap-4 border-t border-border py-6 first:border-t-0 lg:border-t-0 lg:px-8 lg:py-7 lg:first:pl-0 lg:first:pr-8 lg:[&:not(:first-child)]:border-l"
            >
              <Icon aria-hidden="true" className="size-8 shrink-0 text-primary" />
              <div className="flex flex-col gap-1">
                <p className="text-label-lg text-primary">{item.title}</p>
                <p className="text-body-md text-on-surface-variant">{item.text}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
