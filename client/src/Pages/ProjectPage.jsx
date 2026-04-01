import React from "react";
import { Project } from "../Components/ProjectGrid";

const ProjectPage = () => {
  const project1 = ["React", "Nodejs", "Expressjs", "MongoDB"];
  const mobile = ["Flutter", "Dart", "Riverpod"];
  const both = [...project1, ...mobile, "Version control"];
  return (
    <section className="py-8 sm:py-12 bg-gray-50 dark:bg-gray-800 -mx-6 px-4 sm:px-6">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-10 text-center">
        My Projects
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <Project
          hoverTitle="E-commerce Platform"
          hoverDescription="Full-stack online shopping experience"
          stacks={project1}
          title="E-commerce Platform"
          description="A modern e-commerce solution with seamless checkout process, product
          management, and order tracking."
          image="https://images.unsplash.com/photo-1547658719-da2b51169166"
        />
        <Project
          hoverTitle="Wallpaper Studio"
          hoverDescription="Wallpaper Gallery Desktop app"
          stacks={mobile}
          title="Wallpaper Studio"
          description="A Gallery to display beautiful and exotic mobile and desktop wallpaper."
          githubLink="https://github.com/HarlabE/Wallpaper-Studio.git"
          image="image.png"
        />
        <Project
          hoverTitle="RiverWallet"
          hoverDescription="Crypto-currency Wallet Mobile app"
          stacks={mobile}
          title="RiverWallet"
          description="A Crypto Currency Wallet with live charts that display current prices, "
          githubLink="https://github.com/HarlabE/RiverWallet.git"
          image="https://plus.unsplash.com/premium_photo-1663931932716-3086b87f2ed1?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y3J5cHRvfGVufDB8fDB8fHww"
        />
        <Project
          hoverTitle="Diaspora"
          hoverDescription="A Social media mobile app"
          stacks={both}
          title="Diospora"
          description="A Social media app created by an organization called Brightfort which i worked for"
          //   githubLink="https://github.com/HarlabE/RiverWallet.git"
          image="diaspora.jpg"
        />
        <Project
          hoverTitle="TrustId"
          hoverDescription="Anti-fraud Id checker"
          stacks={mobile}
          title="TrustId"
          description="A Crypto Currency Wallet with live charts that display current prices, "
          githubLink="https://github.com/HarlabE/RiverWallet.git"
          image="https://images.unsplash.com/photo-1603899122634-f086ca5f5ddd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2VjdXJlfGVufDB8fDB8fHww"
        />
        <Project
          hoverTitle="Jambay"
          hoverDescription="Ticket Booking web app "
          stacks={project1}
          title="Jambay"
          description="Ticket booking platform along side concession purchase "
          githubLink="https://github.com/HarlabE/jambay_backend.git"
          image="https://plus.unsplash.com/premium_photo-1718674394245-9f270c5fd2b3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8dGlja2V0fGVufDB8fDB8fHww"
        />
      </div>
    </section>
  );
};

export default ProjectPage;
