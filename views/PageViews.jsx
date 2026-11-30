'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import { useSite } from '@/components/ui/SiteShell';
import HomePage from '@/page-components/HomePage';
import AboutPage from '@/page-components/AboutPage';
import ProductsPage from '@/page-components/ProductsPage';
import ProjectsPage from '@/page-components/ProjectsPage';
import ContactPage from '@/page-components/ContactPage';

export function HomeView() {
  const { navigateTo } = useSite();
  return <HomePage onNavigate={navigateTo} />;
}

export function AboutView() {
  const { navigateTo, openQuote } = useSite();
  return <AboutPage onNavigate={navigateTo} onOpenQuote={openQuote} />;
}

export function ProductsView() {
  const { openQuote, selectProduct } = useSite();
  const params = useSearchParams();
  return (
    <ProductsPage
      initialCategory={params.get('category') || undefined}
      initialSystem={params.get('system') || undefined}
      onOpenQuote={openQuote}
      onSelectProduct={selectProduct}
    />
  );
}

export function ProjectsView({ imageFiles }) {
  const { navigateTo, openQuote } = useSite();
  const params = useSearchParams();
  return (
    <ProjectsPage
      imageFiles={imageFiles}
      initialCategory={params.get('category') || undefined}
      onNavigate={navigateTo}
      onOpenQuote={openQuote}
    />
  );
}

export function ContactView() {
  return <ContactPage />;
}
