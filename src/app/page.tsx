"use client";

import { SiteThemeProvider } from '@/components/sections/ThemeProvider';
import NavbarBase from '@/components/navigation/NavbarBase';
import BillboardHero from '@/components/sections/layouts/hero/BillboardHero';
import SplitAbout from '@/components/sections/layouts/about/SplitAbout';
import HowToBuy3D from '@/components/sections/layouts/howtobuy/3DHTB';
import TextGridTokenomics from '@/components/sections/layouts/tokenomics/TextGridTokenomics';
import FooterLogoEmphasisBackgroundGradient from '@/components/footer/FooterLogoEmphasisBackgroundGradient';

export default function Home() {
  return (
    <SiteThemeProvider theme={{ styleVariant: "futuristicAndOutOfBox", colorTemplate: 2, textAnimation: "slide" }}>
      <div id="nav" data-section="nav">
        <NavbarBase
          logoSrc="/images/logo.svg"
          logoAlt="BlueNova Logo"
          leftButtonText="Menu"
          rightButtonText="Contact"
          onLeftButtonClick={() => {}}
          onRightButtonClick={() => {}}
          className="z-10 sticky top-0"
        />
      </div>
      <div id="hero" data-section="hero" className="scroll-mt-24">
        <BillboardHero
          title="Welcome to BlueNova SaaS"
          subtitle="Your ultimate solution for managing all tasks in one place"
        />
      </div>
      <div id="about" data-section="about">
        <SplitAbout
          description="At BlueNova, we redefine efficiency by bringing all your tools into one unified platform. Whether you’re a small business or a large enterprise, our SaaS solutions cater to all your needs."
        />
      </div>
      <div id="how-to-buy" data-section="how-to-buy">
        <HowToBuy3D
          title="How to Buy BlueNova"
          steps={[
            { title: 'Step 1', description: 'Visit our website and create an account.', position: 'left', image: '/images/placeholder1.avif', isCenter: false },
            { title: 'Step 2', description: 'Choose a subscription plan that suits you.', position: 'center', image: '/images/placeholder2.avif', isCenter: true },
            { title: 'Step 3', description: 'Complete your purchase and enjoy our services!', position: 'right', image: '/images/placeholder3.avif', isCenter: false },
          ]}
        />
      </div>
      <div id="tokenomics" data-section="tokenomics">
        <TextGridTokenomics
          title="Understanding Our Tokenomics"
          description="BlueNova operates on transparency and trust, ensuring our clients understand the value we deliver."
          tokenData={[
            { value: '10M', description: 'Total Supply' },
            { value: '2M', description: 'Tokens Available' },
            { value: '1M', description: 'Initial Supply' },
            { value: '1.2M', description: 'Locked for Development' },
          ]}
        />
      </div>
      <div id="footer" data-section="footer">
        <FooterLogoEmphasisBackgroundGradient
          logoSrc="/images/logo.svg"
          logoAlt="BlueNova Logo"
          logoText="© 2024 BlueNova SaaS"
          items={[
            { label: 'Privacy Policy', onClick: () => {} },
            { label: 'Terms of Service', onClick: () => {} },
            { label: 'Help Center', onClick: () => {} },
          ]}
          className=""
          containerClassName=""
          gradientClassName=""
          gradientStyle={{}}
          logoClassName=""
        />
      </div>
    </SiteThemeProvider>
  );
}