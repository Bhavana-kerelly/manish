import { useCallback, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ContactHero } from '@components/contact/ContactHero';
import { CreativeWorldSelector } from '@components/contact/CreativeWorldSelector';
import { EnquiryForm } from '@components/contact/EnquiryForm';
import { DirectContactOptions } from '@components/contact/DirectContactOptions';
import { ContactClosingSection } from '@components/contact/ContactClosingSection';
import { SiteFooter } from '@components/SiteFooter';
import {
  CREATIVE_IDENTITIES,
  resolveIdentityFromQuery,
  type CreativeIdentityId,
} from '@data/contactConfig';
import { useSmoothScroll } from '@hooks/useSmoothScroll';
import '@components/contact/contact-page.css';

export default function ContactPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { scrollTo } = useSmoothScroll();

  const selectedIdentity = useMemo(
    () => resolveIdentityFromQuery(searchParams),
    [searchParams]
  );

  useEffect(() => {
    const brand =
      CREATIVE_IDENTITIES.find((item) => item.id === selectedIdentity) ?? CREATIVE_IDENTITIES[0];
    document.title = `Contact — ${brand.title} | Manish Linga`;
  }, [selectedIdentity]);

  const updateQueryIdentity = useCallback(
    (nextId: CreativeIdentityId) => {
      const next = new URLSearchParams(searchParams);
      next.delete('enquiry');
      next.set('type', nextId);
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams]
  );

  const handleSelectFromWorlds = useCallback(
    (nextId: CreativeIdentityId) => {
      updateQueryIdentity(nextId);
      window.requestAnimationFrame(() => {
        scrollTo('#contact-form');
      });
    },
    [updateQueryIdentity, scrollTo]
  );

  return (
    <main className="ct-page" aria-label="Contact Manish Linga Studio">
      <ContactHero />
      <CreativeWorldSelector
        selectedIdentity={selectedIdentity}
        onSelectIdentity={handleSelectFromWorlds}
      />
      <EnquiryForm
        selectedIdentity={selectedIdentity}
        onChangeIdentity={updateQueryIdentity}
      />
      <DirectContactOptions />
      <ContactClosingSection />
      <SiteFooter />
    </main>
  );
}
