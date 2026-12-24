
import React from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ServiceDetail from '@/components/services/ServiceDetail';
import { WEB_DEVELOPMENT } from '@/data/serviceContent';

const WebDevelopment = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main id="main-content" className="flex-grow pt-24">
        <ServiceDetail content={WEB_DEVELOPMENT} path="/services/web-development" />
      </main>
      <Footer />
    </div>
  );
};

export default WebDevelopment;
