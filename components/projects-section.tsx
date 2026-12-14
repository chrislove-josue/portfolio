"use client"

import { useInView } from "react-intersection-observer"
import { ExternalLink, GitPullRequest } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useLanguage } from "@/contexts/language-context"

export function ProjectsSection() {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true,
  })
  const { t } = useLanguage()

  const projects = [
       
   {
  titleKey: "Refonte du site de Jeny SAS",
  descriptionKey: "Opérateur global de télécommunications, agréé ARCEP Bénin depuis 2015. Nous connectons particuliers et entreprises sur l'ensemble du territoire, des grandes villes aux zones les plus éloignées.",
  image: "/img/jeny-sas.png?height=300&width=600",
  liveUrl: "https://jenysas.bj/",
},
 
 {
  titleKey: "Refonte du site de NIC Bénin",
  descriptionKey: "Registre officiel du domaine national .bj, géré par JENY SAS sur délégation de NIC BJ",
  image: "/img/nicbj.png?height=300&width=600",
  liveUrl: "https://nic.bj/",
},

 
 {
  titleKey: "Le site de ONG TAUF",
  descriptionKey: "L'ONG TAUF est une organisation non gouvernementale béninoise dédiée à la promotion des sciences et des mathématiques et à l'éducation des jeunes, notamment à travers la Dictée PGL Bénin, le Test TAUF et des formations à forte valeur ajoutée.",
  image: "/img/nicbj.png?height=300&width=600",
  liveUrl: "https://ong-tauf-benin.bj",
},

 {
  titleKey: " Fanfare Céleste La Trompette de Dieu de l'Atlantique",
  descriptionKey: "Fanfare Céleste La Trompette de Dieu de l'Atlantique, une fanfare au service de Dieu et de la communauté chrétienne",
  image: "/img/fctd.png?height=300&width=600",
  //liveUrl: "https://fctda.tdscloud.cloud/",
},
 
  {
  titleKey: "Hôtels Bénin",
  descriptionKey: "La plateforme qui rassemble hôtels, résidences, villas et salles de fête du Bénin, pour préparer votre séjour en toute confiance.",
  image: "/img/hb.png?height=300&width=600",
  liveUrl: "https://hb.tdscloud.cloud/",
},
    
   {
  titleKey: "Conférence des merveilles",
  descriptionKey: "Création d'avatar pour la Conférence des merveilles de la Rhapsodie des Réalités.",
  image: "/img/flyer.jpg?height=300&width=600",
  liveUrl: "https://avatar-conf-merveilles.vercel.app",
  //githubUrl: "https://github.com/chrislove-josue/CE_BENIN_REP",
},
  {
  titleKey: "ONG TAUF",
  descriptionKey: "L'ONG TAUF est une organisation non gouvernementale béninoise dédiée à la promotion des sciences et des mathématiques et à l'éducation des jeunes, notamment à travers la Dictée PGL Bénin, le Test TAUF et des formations à forte valeur ajoutée.",
  image: "/img/ong_tauf.jpg?height=300&width=600",
  //githubUrl: "https://github.com/chrislove-josue/tauf_ong",
}, 
    
   {
  titleKey: "AMAZING GROUP",
  descriptionKey: "Agence spécialisée en communication et projets : créativité, construction, transport, promotion et résultats.",
  image: "/img/amazing-group.png?height=300&width=600",
  githubUrl: "https://github.com/chrislove-josue/amazing-group",
},

    {
      titleKey: "Application de jeux (jeu de mémoire et de devinette de nombre caché)",
      descriptionKey: "Application de jeux de mémoire et de devinette de nombre caché pour tester vos compétences cognitives et votre capacité à résoudre des énigmes.",
      image: "/img/memory.png?height=300&width=600",
      liveUrl: "https://club-1778796717158.web.app/",
    },
    //{
    //  titleKey: "Nextmux Devis",
    //  descriptionKey: "Gestion des devis et factures",
     // image: "/img/Nextmux-white.png?height=300&width=600",
     // liveUrl: "https://nextmux.net/ecosystem/portfolio",

   // },
    {
      titleKey: "Find My Device",
      descriptionKey: "Solution de géolocalisation et de protection d'appareils électroniques. Localisez, protégez et récupérez vos appareils.",
      image: "/img/fmd.png?height=300&width=600",
      //liveUrl: "https://fmd.tdscloud.cloud/",
    },
    {
      titleKey: "Eazzy Lotto",
      descriptionKey: "Une plateforme de prédiction de combinaisons gagnantes de lotterie.",
      image: "/img/eazyloto.png?height=300&width=600",
      liveUrl: "https://www.figma.com/proto/4bikdh7fGsojlI9mDMlDBs/Eazzylotto?node-id=4-27&starting-point-node-id=4%3A27",

    },
    {
      titleKey: "GPI GBEWA",
      descriptionKey: "Logiciel d'administration des activités internes du projet Gbewa",
      image: "/img/gbewa.png?height=300&width=600",
      liveUrl: "https://www.figma.com/proto/4bikdh7fGsojlI9mDMlDBs/Gbewa?node-id=4-27&starting-point-node-id=4%3A27",},
    {
      titleKey: "Asebat",
      descriptionKey: "Boutique de vente des matériaux de construction",
      image: "/img/asebat.png?height=300&width=600",
      liveUrl: "https://www.figma.com/proto/rtEBR7BVeKJrCegkqTQicp/ASEBAT?node-id=8-163&t=aEoQ0NSTPjBsiN2Q-0&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=8%3A163",
    },
    {
      titleKey: "The Glow Parlor",
      descriptionKey: "Plateforme spécialisée dans la vente des produits de soins de la peau haut de gamme, conçus pour révéler votre éclat naturel.",
      image: "/img/tgp.jpeg?height=300&width=600",
      githubUrl: "https://gitlab.com/sounesatchougo/the-glow-parlor.git",

    },

   // {
    // titleKey: "Solink",
    //  descriptionKey: "Une plateforme internationale de publications, d'annonces et d'échanges de service.",
    //  image: "/img/solink.png?height=300&width=600",
    //  liveUrl: "https://www.solink.fr",
    //},

    {
      titleKey: "PREMIER CLASS SOCCER",
      descriptionKey: "Une plateforme d'organisation des événements sportifs",
      image: "/img/logo.svg?height=300&width=600",
      liveUrl: "https://www.figma.com/proto/yuygQQTPIW7p6tvzdMDdpq/PREMIER-CLASS-SOCCER?node-id=6533-21569&t=8A7zxoPjMNlzYgN2-0&scaling=min-zoom&content-scaling=fixed&page-id=429%3A8295&starting-point-node-id=6533%3A21569&show-proto-sidebar=1",

    },
    {
      titleKey: "Greatflix",
      descriptionKey: "Une plateforme offrant des services d'abonnement et de réabonnement à Netflix et Prime Video",
      image: "/img/greatflix.jpeg?height=300&width=600",
      liveUrl: "https://greatflixt.vercel.app/",
      githubUrl: "https://gitlab.com/sounesatchougo/great.git",
    },
    // {
    //   titleKey: "SPA Mistinguett",
    //   descriptionKey: "Salon de soins et de mode",
    //   image: "/img/greatflix.jpeg?height=300&width=600",
    //   liveUrl: "https://spa-mistinguett.vercel.app/",
    //   githubUrl: "https://gitlab.com/sounesatchougo/spa-mistinguett.git",
    // },
  ]

  return (
    <section id="projects" ref={ref} className="py-8 md:py-16 lg:py-24">
      <div className="container">
        <div
          className={`space-y-6 transition-all duration-1000 ${inView ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
            }`}
        >

          <div className="space-y-2 text-center">
            <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl md:text-4xl lg:text-5xl">
              {t("projects.title")}
            </h2>
            <p className="mx-auto max-w-[700px] text-gray-500 dark:text-gray-400 text-sm sm:text-base md:text-lg">
              {t("projects.subtitle")}
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="overflow-hidden flex flex-col h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-lg group"
              >
                <div className="relative aspect-video overflow-hidden">
                  <Image
                    src={project.image || "/img/placeholder.svg"}
                    alt={t(project.titleKey)}
                    fill
                    className="p-4 transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl transition-colors duration-300 group-hover:text-primary">
                    {t(project.titleKey)}
                  </CardTitle>
                  <CardDescription className="text-sm sm:text-base">{t(project.descriptionKey)}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  {/* <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge
                        key={tagIndex}
                        variant="secondary"
                        className="text-xs transition-colors duration-300 group-hover:bg-primary/10 group-hover:text-primary"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div> */}
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="transition-all duration-300 group-hover:border-primary group-hover:text-primary"
                  >
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                      <GitPullRequest className="mr-2 h-4 w-4" />
                      {t("projects.code")}
                    </a>
                  </Button>
                  <Button asChild size="sm" className="transition-all duration-300 group-hover:bg-primary/90">
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="mr-2 h-4 w-4" />
                      {t("projects.demo")}
                    </a>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
