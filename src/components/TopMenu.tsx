import React from 'react';
import TopMenuItem from './TopMenuItem';

export default function TopMenu() {
  return (
    <div className="h-16 bg-[#F3EFE0] fixed top-0 left-0 right-0 z-50 flex justify-end items-center px-8 shadow-md">
      <TopMenuItem title="Booking" pageRef="/booking" />
      <div className="h-10 ml-6 flex items-center">
        <img 
          src="/img/logo.png" 
          className="h-full w-auto object-contain" 
          alt="logo" 
        />
      </div>
    </div>
  );
}