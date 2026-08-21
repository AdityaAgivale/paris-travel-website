import fs from 'fs';

function replaceExact(filePath, search, replaceStr) {
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf8');
    content = content.replace(search, replaceStr);
    fs.writeFileSync(filePath, content);
    console.log('Reverted in', filePath);
  }
}

// 1. App.tsx
replaceExact('src/App.tsx', 
  'className="relative w-full min-h-screen bg-transparent text-white flex flex-col justify-between overflow-hidden mx-auto pb-10"',
  'className="relative w-full h-[900px] max-h-[900px] bg-transparent text-white flex flex-col justify-between overflow-hidden mx-auto"'
);

// 2. TrustedBrandsSection.tsx
replaceExact('src/components/TrustedBrandsSection.tsx',
  'className="relative w-full min-h-screen bg-transparent text-white py-20 sm:py-28 overflow-hidden flex flex-col justify-center gap-16"',
  'className="relative w-full bg-transparent text-white pt-20 sm:pt-28 pb-16 overflow-hidden flex flex-col justify-between"'
);

// 3. SplitFeaturesSection.tsx
replaceExact('src/components/SplitFeaturesSection.tsx',
  'className="relative w-full min-h-screen bg-transparent text-white py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden flex flex-col justify-center"',
  'className="relative w-full bg-transparent text-white py-24 sm:py-32 px-6 sm:px-10 lg:px-16 overflow-hidden"'
);

// 4. TestimonialMetricSection.tsx
replaceExact('src/components/TestimonialMetricSection.tsx',
  'className="relative w-full min-h-screen bg-transparent text-white py-20 sm:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden flex flex-col justify-center"',
  'className="relative w-full bg-transparent text-white py-20 sm:py-28 px-6 sm:px-10 lg:px-16 overflow-hidden"'
);

// 5. KineticStudioSection.tsx
replaceExact('src/components/KineticStudioSection.tsx',
  'className="relative w-full min-h-screen bg-transparent text-white pt-24 sm:pt-32 pb-28 px-6 sm:px-10 lg:px-16 overflow-hidden flex flex-col justify-center gap-8"',
  'className="relative w-full bg-transparent text-white pt-24 sm:pt-32 pb-28 px-6 sm:px-10 lg:px-16 overflow-hidden"'
);
