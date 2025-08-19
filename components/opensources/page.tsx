
"use client";

import { useEffect, useState, useMemo } from "react";

type Repo = {
  title: string;
  href: string;
  imageSrc: string;
  badgeSrc: string;
  badgeAlt: string;
  desc: string;
  langColor: string;
  lang: string;
  shortLang: string;
  forks: number;
  stars: number;
};

type GitHubRepo = {
  name: string;
  html_url: string;
  description?: string;
  language?: string;
  forks_count?: number;
  stargazers_count?: number;
};

// Cache for GitHub API responses
const cache = new Map<string, unknown>();
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

async function fetchWithCache(url: string): Promise<unknown> {
  const cached = cache.get(url);
  if (cached && Date.now() - (cached as { timestamp: number }).timestamp < CACHE_DURATION) {
    return (cached as { data: unknown }).data;
  }

  try {
    const response = await fetch(url);
    const data = await response.json();
    cache.set(url, { data, timestamp: Date.now() });
    return data;
  } catch (error) {
    console.error('Failed to fetch:', url, error);
    return null;
  }
}

export default function OpenSources() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const repoUrls = [
      "https://api.github.com/repos/navarasu/opencv-log",
      "https://api.github.com/repos/navarasu/serverless-ruby-layer",
      "https://api.github.com/repos/navarasu/onedark.nvim",
    ];

    const fetchRepos = async () => {
      try {
        const data = await Promise.all(
          repoUrls.map((url) => fetchWithCache(url))
        );

        const formatted = data
          .filter(Boolean)
          .map((repo) => {
            const r = repo as GitHubRepo;
            return {
              title: r.name,
              href: r.html_url,
              imageSrc:
                r.name === "opencv-log"
                  ? "https://raw.githubusercontent.com/navarasu/opencv-log/master/docs/assets/opencv-log-bl.png"
                  : r.name === "serverless-ruby-layer"
                  ? "https://raw.githubusercontent.com/navarasu/serverless-ruby-layer/master/docs/assets/serverless-ruby-layer.png"
                  : "https://user-images.githubusercontent.com/20145075/119054213-e1635e80-b9e4-11eb-8a8a-b228c185121a.png",
              badgeSrc:
                r.name === "opencv-log"
                  ? "https://img.shields.io/pypi/v/opencv-log.svg"
                  : r.name === "serverless-ruby-layer"
                  ? "https://img.shields.io/npm/v/serverless-ruby-layer.svg"
                  : "https://img.shields.io/badge/vimplug-latest-blue",
              badgeAlt: "Version Badge",
              desc: r.description || "No description available",
              langColor:
                r.language === "Python"
                  ? "#3572A5"
                  : r.language === "JavaScript"
                  ? "#f1e05a"
                  : "#000080",
              lang: r.language || "Unknown",
              shortLang:
                r.language === "Python"
                  ? "Py"
                  : r.language === "JavaScript"
                  ? "JS"
                  : "Lu",
              forks: r.forks_count || 0,
              stars: r.stargazers_count || 0,
            };
          });

        setRepos(formatted);
      } catch (error) {
        console.error('Error fetching repos:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, []);

  const memoizedRepos = useMemo(() => repos, [repos]);

  if (loading) {
    return (
      <div className="w-full h-auto bg-[#fbfbfb] text-[#1e4356] font-light text-[15px] leading-[20px] tracking-[.02em] font-[Raleway,sans-serif] mx-auto sm:mx-auto translate-x-[10px] sm:translate-x-0 border-b border-b-[#e5e5e5]">
        <div className="pt-6 pb-4 max-w-[1140px] w-full h-auto mx-auto sm:mx-auto">
          <div className="w-full sm:p-4 md:p-8 flex flex-wrap justify-between -mx-[15px]">
            <div className="mt-8 w-full px-4 sm:px-6 md:px-7 lg:px-8">
              <div className="w-full max-w-[1044px] h-auto">
                <div className="w-full max-w-[1014px] h-auto">
                  <h3 className="text-[30px] leading-[46px] text-[#233142] mb-8 capitalize font-bold font-[Spartan,sans-serif] -mt-4">
                    Open Sources<span className="text-[#FE4066]">.</span>
                  </h3>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-x-18 gap-6 sm:gap-6 md:gap-16 lg:gap-4 place-items-center">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="border border-gray-200 p-3 sm:p-5 md:p-5 py-2 rounded-[10px] bg-white shadow-sm w-full max-w-[350px] sm:max-w-[380px] md:max-w-[370px] lg:max-w-[492px] h-40 animate-pulse">
                    <div className="h-8 bg-gray-200 rounded mb-3"></div>
                    <div className="h-4 bg-gray-200 rounded mb-2"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      id="opensource"
      className="w-full h-auto bg-[#fbfbfb] text-[#1e4356] font-light text-[15px] leading-[20px] tracking-[.02em] font-[Raleway,sans-serif] mx-auto sm:mx-auto translate-x-[10px] sm:translate-x-0 border-b border-b-[#e5e5e5]"
    >
      <div className="pt-6 pb-4 max-w-[1140px] w-full h-auto mx-auto sm:mx-auto">
        <div className="w-full sm:p-4 md:p-8 flex flex-wrap justify-between -mx-[15px]">
          <div className="mt-8 w-full px-4 sm:px-6 md:px-7 lg:px-8">
            <div className="w-full max-w-[1044px] h-auto">
              <div className="w-full max-w-[1014px] h-auto">
                <h3 className="text-[30px] leading-[46px] text-[#233142] mb-8 capitalize font-bold font-[Spartan,sans-serif] -mt-4">
                  Open Sources<span className="text-[#FE4066]">.</span>
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-2 gap-x-18 gap-6 sm:gap-6 md:gap-16 lg:gap-4 place-items-center">
              {memoizedRepos.map((item, index) => (
                <div
                  key={item.title}
                  className={`border border-gray-200 p-3 sm:p-5 md:p-5 py-2 rounded-[10px] bg-white text-gray-700 cursor-pointer shadow-sm w-full max-w-[350px] sm:max-w-[380px] md:max-w-[370px] lg:max-w-[492px] ${
                    index === 1 ? "ml-3 sm:ml-6 md:ml-4 lg:ml-3" : ""
                  } ${index === 2 ? "lg:h-[174.5px]" : "lg:h-[164.5px]"} lg:w-[492px] h-full mx-auto`}
                >
                  <div className="flex justify-between items-start mb-3 sm:mb-4 md:mb-3">
                    <a href={item.href} target="_blank" rel="noreferrer">
                      <img
                        src={item.imageSrc}
                        alt={item.title}
                        className="h-[35px] sm:h-[35px] md:h-[36px] lg:h-[50px] object-contain"
                        loading="lazy"
                      />
                    </a>
                    <a href={item.badgeSrc} target="_blank" rel="noreferrer">
                      <img
                        src={item.badgeSrc}
                        alt={item.badgeAlt}
                        className="h-[12px] sm:h-[13px] md:h-[14px] lg:h-[15px]"
                        loading="lazy"
                      />
                    </a>
                  </div>

                  <div className="h-[1px] bg-gray-200 mb-2 sm:mb-3 md:mb-2"></div>

                  <p className="text-[15px] sm:text-sm md:text-[15px] mb-2 sm:mb-3 md:mb-2 w-full font-light tracking-tightest text-[#586069] max-w-[458px] h-auto leading-[20px]">
                    {item.desc}
                  </p>

                  <div
                    className={`flex justify-end space-x-2 sm:space-x-4 md:space-x-3 text-[12.75px] sm:text-[10px] md:text-[12.75px] text-gray-600 ${
                      index === 0 ? "-mt-3" : index == 1 ? "-mt-3": index == 2 ? "-mt-4":""
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: item.langColor }}
                      ></div>
                      <span className="hidden sm:inline md:inline">
                        {item.lang}
                      </span>
                      <span className="sm:hidden md:hidden">
                        {item.shortLang}
                      </span>
                    </span>

                    <span className="flex items-center gap-1 text-gray-500 tabular-nums text-sm">
                      <svg
                        aria-hidden="true"
                        height="16.8"
                        width="12"
                        fill="currentColor"
                        viewBox="0 0 10 16"
                      >
                        <path
                          fillRule="evenodd"
                          d="M8 1a1.993 1.993 0 0 0-1 3.72V6L5 8 3 6V4.72A1.993 1.993 0 0 0 2 1a1.993 1.993 0 0 0-1 3.72V6.5l3 3v1.78A1.993 1.993 0 0 0 5 15a1.993 1.993 0 0 0 1-3.72V9.5l3-3V4.72A1.993 1.993 0 0 0 8 1z"
                        />
                      </svg>
                      <p className="m-0">{item.forks}</p>
                    </span>

                    <span className="flex items-center gap-1 tabular-nums">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="20"
                        viewBox="0 0 14 14"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M14 6l-4.9-.64L7 1 4.9 5.36 0 6l3.6 3.26L2.67 14 7 11.67 11.33 14l-.93-4.74L14 6z"
                        />
                      </svg>
                      {item.stars}
                    </span>
                  </div>
                </div>
              ))}
              <div className="w-full flex justify-end mt-[-80px] sm:mt-[-150px] md:mt-[-200px] lg:mt-[-150px] ml-4 sm:ml-6 md:ml-8 lg:ml-2">
                <a
                  href="https://github.com/navarasu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="uppercase font-bold text-[#777777] text-[14.25px] font-[Raleway,sans-serif]"
                >
                  View more
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
 