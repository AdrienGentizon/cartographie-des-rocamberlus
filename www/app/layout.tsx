import { Analytics } from "@vercel/analytics/next";

import React from "react";

import { Metadata } from "next";

import Header from "@/components/Header/Header";
import Link from "@/components/Link/Link";
import { Main } from "@/components/Main/Main";
import getAssetsCollection from "@/queries/getAssetsCollection";
import getHeaderContent from "@/utils/getHeaderContent";
import getHomePageContent from "@/utils/getHomePageContent";

import Container from "../components/Container/Container";
import Loader from "../components/Link/Loader/Loader";
import StorageProvider from "../components/contexts/StorageContext";
import { ASSETS } from "../utils/assetsIds";
import "./globals.css";

async function getAssets() {
  return getAssetsCollection(Object.values(ASSETS));
}

export const metadata: Metadata = {
  title: "Cartographie des rocamberlus",
  description: "La cartographie des environnements d'art singulier",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [assets, { homePage }, header] = await Promise.all([
    getAssets(),
    getHomePageContent(),
    getHeaderContent(),
  ]);

  return (
    <html lang="fr">
      <StorageProvider>
        <body>
          <Container assets={assets}>
            <Header
              title={homePage?.title === null ? undefined : homePage?.title}
              mainTitlePicture={homePage?.mainTitlePicture}
              assets={header.assets}
            />
            <Main>
              {children}
              <footer className="py-0.5 text-xs font-light">
                fabriqué par Brian<strong>&</strong>Nono
                <span className="px-2">|</span>
                <Link
                  href={`/legal`}
                  className="cursor-pointer underline hover:text-purple-500"
                >
                  mentions légales
                </Link>
              </footer>
            </Main>
          </Container>
          <Loader />
        </body>
      </StorageProvider>
      <Analytics />
    </html>
  );
}
