import { useState, useEffect } from &#39;react&#39;;

// Sample sites data - in a real app, this would come from a database
const SAMPLE_SITES = [
  {
    id: &#39;site1&#39;,
    name: &#39;OnTarget Couriers&#39;,
    subdomain: &#39;ontargetcouriers&#39;,
    path: &#39;/ontargetcouriers&#39;,
    theme: &#39;modern&#39;,
    content: {
      title: &#39;OnTarget Couriers&#39;,
      description:
        &#39;Professional courier services across the UK - Fast, reliable, and on target delivery solutions&#39;,
      sections: [
        {
          type: &#39;hero&#39;,
          title: &#39;OnTarget Couriers&#39;,
          subtitle: &#39;Fast & Reliable UK Delivery Services&#39;,
          content:
            &#39;Professional courier services that deliver on time, every time. From same-day delivery to nationwide logistics solutions.&#39;,
        },
        {
          type: &#39;about&#39;,
          title: &#39;About Our Services&#39;,
          content:
            &#39;With years of experience in the logistics industry, OnTarget Couriers provides reliable, fast, and secure delivery services across the United Kingdom. Our commitment to excellence ensures your packages reach their destination safely and on schedule.&#39;,
        },
        {
          type: &#39;projects&#39;,
          title: &#39;Our Services&#39;,
          content: &#39;Comprehensive delivery solutions for all your shipping needs&#39;,
        },
        {
          type: &#39;contact&#39;,
          title: &#39;Get a Quote&#39;,
          content: &#39;Ready to ship? Contact us for a competitive quote on your delivery needs.&#39;,
        },
      ],
    },
    settings: {
      primaryColor: &#39;#dc2626&#39;,
      secondaryColor: &#39;#991b1b&#39;,
      fontFamily: &#39;Inter&#39;,
      enableAnalytics: true,
    } },
  {
    id: &#39;site2&#39;,
    name: &#39;OnTarget Designs&#39;,
    subdomain: &#39;ontargetdesigns&#39;,
    path: &#39;/ontargetdesigns&#39;,
    theme: &#39;minimal&#39;,
    content: {
      title: &#39;OnTarget Designs&#39;,
      description:
        &#39;Creative design solutions for modern businesses - Web design, branding, and digital marketing&#39;,
      sections: [
        {
          type: &#39;hero&#39;,
          title: &#39;OnTarget Designs&#39;,
          subtitle: &#39;Creative Design Solutions&#39;,
          content:
            &#39;Professional web design, branding, and digital marketing services that help your business stand out in the digital landscape.&#39;,
        },
        {
          type: &#39;about&#39;,
          title: &#39;About Our Design Studio&#39;,
          content:
            &#39;We specialize in creating stunning websites, compelling brand identities, and effective digital marketing campaigns. Our team of creative professionals is dedicated to delivering designs that not only look great but also drive results.&#39;,
        },
        {
          type: &#39;projects&#39;,
          title: &#39;Our Portfolio&#39;,
          content: &#39;Explore our latest design projects and creative work&#39;,
        },
        {
          type: &#39;contact&#39;,
          title: &#39;Start Your Project&#39;,
          content:
            &quot;Ready to transform your brand? Let&#39;s discuss your design project and create something amazing together.&quot;,
        },
      ],
    },
    settings: {
      primaryColor: &#39;#7c3aed&#39;,
      secondaryColor: &#39;#5b21b6&#39;,
      fontFamily: &#39;Inter&#39;,
      enableAnalytics: true,
    } },
  {
    id: &#39;site3&#39;,
    name: &#39;Velocities Ltd&#39;,
    subdomain: &#39;velocities&#39;,
    path: &#39;/velocities&#39;,
    theme: &#39;dark&#39;,
    content: {
      title: &#39;Velocities Ltd&#39;,
      description:
        &#39;Innovative technology solutions and digital transformation services for forward-thinking businesses&#39;,
      sections: [
        {
          type: &#39;hero&#39;,
          title: &#39;Velocities Ltd&#39;,
          subtitle: &#39;Accelerating Digital Innovation&#39;,
          content:
            &#39;Cutting-edge technology solutions that accelerate your business growth and digital transformation journey.&#39;,
        },
        {
          type: &#39;about&#39;,
          title: &#39;About Velocities&#39;,
          content:
            &#39;We are a technology consultancy specializing in digital transformation, software development, and innovative business solutions. Our expertise helps businesses navigate the digital landscape and achieve sustainable growth.&#39;,
        },
        {
          type: &#39;projects&#39;,
          title: &#39;Our Solutions&#39;,
          content: &#39;Comprehensive technology services and digital solutions&#39;,
        },
        {
          type: &#39;contact&#39;,
          title: &#39;Transform Your Business&#39;,
          content:
            &quot;Ready to accelerate your digital transformation? Let&#39;s explore how our technology solutions can drive your business forward.&quot;,
        },
      ],
    },
    settings: {
      primaryColor: &#39;#06b6d4&#39;,
      secondaryColor: &#39;#0891b2&#39;,
      fontFamily: &#39;Inter&#39;,
      enableAnalytics: true,
    } },
];

export const useSiteManager = () => {
  const [sites, setSites] = useState([]);
  const [currentSite, setCurrentSite] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fallback to prevent infinite loading
  useEffect(() => {
    const timeout = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false);
      }
    }, 5000); // 5 second timeout

    return () => clearTimeout(timeout);
  }, [isLoading]);

  // Load sites from localStorage or use sample data
  useEffect(() => {
    const loadSites = () => {
      try {
        const savedSites = localStorage.getItem(&#39;suggestly_sites&#39;);
        if (savedSites) {
          setSites(JSON.parse(savedSites));
        } else {
          // Initialize with sample sites
          setSites(SAMPLE_SITES);
          localStorage.setItem(&#39;suggestly_sites&#39;, JSON.stringify(SAMPLE_SITES));
        }
      } catch (error) {
        setSites(SAMPLE_SITES);
      }
      // Ensure loading is set to false after a short delay to prevent infinite loading
      setTimeout(() => setIsLoading(false), 100);
    };

    loadSites();
  }, []);

  // Detect current site based on subdomain or path
  useEffect(() => {
    const detectCurrentSite = () => {
      const hostname = window.location.hostname;
      const pathname = window.location.pathname;

      // Check for subdomain
      if (hostname.includes(&#39;.&#39;)) {
        const subdomain = hostname.split(&#39;.&#39;)[0];
        const site = sites.find((s) => s.subdomain === subdomain);
        if (site) {
          setCurrentSite(site);
          return;
        }
      }

      // Check for path-based routing
      const pathSite = sites.find((s) => pathname.startsWith(s.path));
      if (pathSite) {
        setCurrentSite(pathSite);
        return;
      }

      // No site detected, show main platform
      setCurrentSite(null);
    };

    if (!isLoading) {
      detectCurrentSite();
    }
  }, [sites, isLoading]);

  // Save sites to localStorage
  const saveSites = (newSites) => {
    setSites(newSites);
    localStorage.setItem(&#39;suggestly_sites&#39;, JSON.stringify(newSites));
  };

  // Add new site
  const addSite = (siteData) => {
    const newSite = {
      id: `site_${Date.now()}`,
      ...siteData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const newSites = [...sites, newSite];
    saveSites(newSites);
    return newSite;
  };

  // Update site
  const updateSite = (siteId, updates) => {
    const newSites = sites.map((site) =>
      site.id === siteId ? { ...site, ...updates, updatedAt: new Date().toISOString() } : site
    );
    saveSites(newSites);
  };

  // Delete site
  const deleteSite = (siteId) => {
    const newSites = sites.filter((site) => site.id !==siteId);
    saveSites(newSites);
  };

  // Get site by ID
  const getSiteById = (siteId) => {
    return sites.find((site) => site.id === siteId);
  };

  // Get site by subdomain
  const getSiteBySubdomain = (subdomain) => {
    return sites.find((site) => site.subdomain === subdomain);
  };

  // Get site by path
  const getSiteByPath = (path) => {
    return sites.find((site) => path.startsWith(site.path));
  };

  return {
    sites,
    currentSite,
    isLoading,
    addSite,
    updateSite,
    deleteSite,
    getSiteById,
    getSiteBySubdomain,
    getSiteByPath,
  };
};
