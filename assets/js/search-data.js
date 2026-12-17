// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-research",
          title: "Research",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/research/";
          },
        },{id: "nav-career",
          title: "Career",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/career/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Use the buttons below to download or open the PDF in a new tab. For more information, feel free to drop an email.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-landed-my-first-job-as-a-full-time-lecturer-in-cse-department-of-brac-university-hello-academia",
          title: 'Landed my first job as a full-time lecturer in CSE department of BRAC...',
          description: "",
          section: "News",},{id: "news-my-first-authored-paper-xlnet-cnn-has-received-the-best-paper-award-in-nsyss-2024",
          title: 'My first-authored paper XLNet-CNN has received the Best paper award in NSysS 2024!...',
          description: "",
          section: "News",},{id: "news-my-undergrad-thesis-paper-5gpt-has-been-published-in-ieee-transactions-on-information-forensics-and-security-a-premier-journal-in-the-field-of-computer-security-with-an-impact-factor-of-8-0",
          title: 'My undergrad thesis paper, 5GPT, has been published in IEEE Transactions on Information...',
          description: "",
          section: "News",},{id: "news-my-first-authored-paper-inceptive-transformers-has-been-accepted-for-presentation-in-the-main-conference-of-emnlp-2025-see-you-all-in-suzhou",
          title: 'My first-authored paper Inceptive Transformers has been accepted for presentation in the main...',
          description: "",
          section: "News",},{id: "news-my-first-authored-paper-on-cognitive-heuristics-in-llm-based-code-vulnerability-detection-has-been-accepted-in-ieee-s-amp-amp-p-2027",
          title: 'My first-authored paper on Cognitive Heuristics in LLM-based Code Vulnerability Detection has been...',
          description: "",
          section: "News",},{id: "news-our-survey-paper-on-agentic-security-has-been-accepted-for-publication-in-tmlr",
          title: 'Our survey paper on Agentic Security has been accepted for publication in TMLR!...',
          description: "",
          section: "News",},{id: "news-my-first-authored-paper-agenttell-behavioural-side-channel-leakage-in-browser-use-agents-has-been-accepted-in-iclr-2027",
          title: 'My first-authored paper AgentTell: Behavioural Side-Channel Leakage in Browser-Use Agents has been accepted...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%73%69%66.%61%73%72%31%31@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/asif-shahriar11", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/asif-shahriar-0135a82a8", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=JzWK7fS2qRUC", "_blank");
        },
      },{
        id: 'social-custom_social',
        title: 'Custom_social',
        section: 'Socials',
        handler: () => {
          window.open("https://cse.sds.bracu.ac.bd/faculty_profile/346/asif_shahriar", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
