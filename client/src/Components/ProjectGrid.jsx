import React from "react";
export const Project = ({
  hoverTitle,
  hoverDescription,
  title,
  description,
  stacks,
  githubLink = "#",
  image,
}) => {
  return (
    <div className="bg-white dark:bg-gray-700 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] group">
      <div className="relative h-48 sm:h-56 overflow-hidden">
        <img
          src={image}
          alt="E-commerce App"
          keywords="web app, e-commerce, shop, online store"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 sm:p-5 text-white">
            <h3 className="text-lg sm:text-xl font-bold">{hoverTitle}</h3>
            <p className="text-sm">{hoverDescription}</p>
          </div>
        </div>
      </div>
      <div className="p-4 sm:p-5">
        <h3 className="text-lg sm:text-xl font-bold mb-2 sm:mb-3 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300 mb-3 sm:mb-4">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {stacks.map((item) => (
            <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-full text-xs">
              {item}
            </span>
          ))}

          {/* <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-full text-xs">
            Node.js
          </span>
          <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-full text-xs">
            MongoDB
          </span>
          <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300 rounded-full text-xs">
            Stripe
          </span> */}
        </div>
        <div className="flex justify-between items-center">
          <a
            href="#"
            className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300 transition-colors duration-300 text-sm font-medium"
          >
            View Project
            <span className="material-symbols-outlined ml-1 text-sm">
              arrow_forward
            </span>
          </a>
          <div className="flex gap-2">
            <a
              href={githubLink}
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-all duration-300"
            >
              <i className="fa-brands fa-github text-lg"></i>
            </a>
            {/* <a
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-primary-100 dark:hover:bg-primary-900/50 transition-all duration-300"
            >
              <span className="material-symbols-outlined text-sm">
                language
              </span>
            </a> */}
          </div>
        </div>
      </div>
    </div>
  );
};
