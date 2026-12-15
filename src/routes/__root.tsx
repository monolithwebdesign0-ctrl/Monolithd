import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { STUDIO_CONTACT } from "../data/studioContent";

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Monolith Design",
  url: "https://monolithdesignweb.com",
  logo: "/assets/brand/monolith-logo-horizontal.png",
  image: "/assets/brand/monolith-og.png",
  description:
    "Estúdio de web design e desenvolvimento focado em pequenos negócios no Brasil, em Portugal e no exterior. Criação de sites profissionais, domínio próprio, gestão de redes sociais e manutenção.",
  email: STUDIO_CONTACT.email,
  telephone: "+55 91 98191-8172",
  sameAs: [STUDIO_CONTACT.instagramUrl],
  areaServed: [
    { "@type": "Country", name: "Brazil" },
    { "@type": "Country", name: "Portugal" },
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "BR",
  },
  serviceType: [
    "Web Design",
    "Web Development",
    "Social Media Management",
    "Website Maintenance",
    "Domain Registration & Hosting Setup",
  ],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#071F18] px-4 text-white">
      <div className="max-w-md text-center">
        <h1 className="font-display text-7xl font-bold text-white">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-white">Página não encontrada</h2>
        <p className="mt-2 text-sm text-white/70">
          O endereço que você procurou não existe ou foi movido.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#1AA383] px-5 py-2.5 text-sm font-semibold text-[#051712] transition-colors hover:bg-[#22b895]"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#071F18] px-4 text-white">
      <div className="max-w-md text-center">
        <h1 className="font-display text-xl font-semibold tracking-tight text-white">
          Não foi possível carregar esta página
        </h1>
        <p className="mt-2 text-sm text-white/70">
          Algo deu errado por aqui. Você pode tentar novamente ou voltar para a página inicial.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#1AA383] px-5 py-2.5 text-sm font-semibold text-[#051712] transition-colors hover:bg-[#22b895]"
          >
            Tentar novamente
          </button>
          <a
            href="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Voltar ao início
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#071F18" },
      { title: "Monolith Design | Sites Profissionais para Pequenos Negócios" },
      {
        name: "description",
        content:
          "Criamos sites profissionais com domínio próprio para pequenos negócios no Brasil, em Portugal e no exterior. Peça seu orçamento sem compromisso.",
      },
      {
        property: "og:title",
        content: "Monolith Design | Sites Profissionais para Pequenos Negócios",
      },
      {
        property: "og:description",
        content:
          "Sites sob medida para quem quer sair da dependência do Instagram e ser encontrado no Google. Atendimento direto no Brasil, em Portugal e em outros países.",
      },
      { property: "og:site_name", content: "Monolith Design" },
      { property: "og:type", content: "website" },
      { property: "og:image", content: "/assets/brand/monolith-og.png" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Monolith Design | Sites Profissionais para Pequenos Negócios",
      },
      {
        name: "twitter:description",
        content:
          "Sites profissionais com domínio incluído e atendimento direto com quem cria o projeto.",
      },
      { name: "twitter:image", content: "/assets/brand/monolith-og.png" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/favicon.png" },
      { rel: "alternate", hrefLang: "pt-BR", href: "/?lang=pt" },
      { rel: "alternate", hrefLang: "pt-PT", href: "/?lang=pt-pt" },
      { rel: "alternate", hrefLang: "en", href: "/?lang=en" },
      { rel: "alternate", hrefLang: "x-default", href: "/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(STRUCTURED_DATA),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
