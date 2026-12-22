export const profile = {
  name: "Salar Mokhtari Laleh",
  tagline: "RL, Deep RL & Robotics",
  location: "Taipei, Taiwan",
  email: "salarmokhtari0@gmail.com",
  website: "salarobot.github.io",
  githubAccounts: ["salarobot", "salarrobot"],
  linkedin: "https://www.linkedin.com/in/salar-mokhtari-laleh",
  cvPath: "/cv/Resume_Salar_Mokhtari_Laleh.pdf",
  // Optional profile links — each icon appears in the social row as soon as a URL is set.
  scholar: "",       // e.g. "https://scholar.google.com/citations?user=…"
  orcid: "",         // e.g. "https://orcid.org/0000-0000-0000-0000"
  researchgate: "",  // e.g. "https://www.researchgate.net/profile/…"
  photo: "/images/photo-1200.jpg",
  summary:
    "I am a Master's student in Electrical Engineering at National Taiwan Normal University (NTNU), where I am a member of the Educational Robotics Center (ERC) Lab. Under the supervision of Dr. Saeed Saeedvand, I research Reinforcement Learning and Deep Reinforcement Learning for humanoid robotics. Before that, I completed my B.Sc. in Computer Engineering at the University of Tabriz, where I also worked on industrial AI projects such as Automated Optical Inspection. I enjoy teaching, sharing knowledge, and building intelligent systems that interact with the real world.",
  seekingPhd: "Actively seeking PhD opportunities in Reinforcement Learning, humanoid robotics, and embodied AI.",
  status: {
    label: "Current position",
    title: "Graduate Researcher — Deep Reinforcement Learning for Humanoid Robotics",
    org: "Educational Robotics Center (ERC) Lab, National Taiwan Normal University",
  },
};

export const socials = [
  { key: "linkedin", icon: "linkedin", label: "LinkedIn", value: "salar-mokhtari-laleh", href: "https://www.linkedin.com/in/salar-mokhtari-laleh" },
  { key: "youtube", icon: "youtube", label: "YouTube", value: "@salarmokhtariL", href: "https://www.youtube.com/@salarmokhtariL" },
  { key: "discord", icon: "discord", label: "Discord", value: "salar_mokhtari3886", href: null },
  { key: "email", icon: "mail", label: "Email", value: "salarmokhtari0@gmail.com", href: "mailto:salarmokhtari0@gmail.com" },
  { key: "location", icon: "map-pin", label: "Location", value: "Taipei, Taiwan", href: null },
];

// Auto-refreshed by .github/workflows/update-videos.yml from the channel's
// public RSS feed — do not hand-edit; re-run that workflow instead.
export { default as videos } from "./videos.json";

export const researchInterests = [
  { title: "Robot Learning & Deep RL", desc: "Reward design & policy training." },
  { title: "Humanoid Locomotion & Control", desc: "Walking, balance & push recovery." },
  { title: "Robust Sim-to-Real Transfer", desc: "Domain randomization & transfer." },
  { title: "Manipulation & Bimanual Skills", desc: "Dual-arm object handling." },
  { title: "Embodied AI & World Models", desc: "Physically grounded representations." },
  { title: "SLAM & Autonomous Navigation", desc: "Mapping, localization & planning." },
];

export const robots = [
  {
    name: "Unitree G1",
    image: "/images/unitree-g1.png",
    note: "Humanoid bimanual manipulation & whole-body control",
    detail: "A full-size humanoid used to study PPO-based bimanual object manipulation and whole-body control, building on locomotion and push-recovery work from THORMANG3.",
    tags: ["Bimanual Manipulation", "Whole-Body Control", "PPO"],
  },
  {
    name: "ROBOTIS THORMANG3",
    image: "/images/thormang3.png",
    note: "29-DoF humanoid locomotion & push recovery",
    detail: "A 29-DoF humanoid platform for comparing on-policy PPO with off-policy SAC. Involved correcting inertial parameters, an automated stand-hold validator, and a 13-term reward for locomotion and push recovery with domain randomization.",
    tags: ["29-DoF", "MuJoCo", "PPO vs. SAC"],
  },
  {
    name: "Diablo",
    image: "/images/diablo.png",
    note: "Wheeled-legged mobile robot",
    detail: "A wheeled-legged mobile robot used for upper-body simulation and control experiments in NVIDIA Isaac Gym at the ERC Lab.",
    tags: ["Wheeled-Legged", "Isaac Gym"],
  },
  {
    name: "ROBOTIS OP3",
    image: "/images/op3.png",
    note: "Small-scale humanoid for RL & control research",
    detail: "A small-scale humanoid used as an accessible testbed for reinforcement learning and control experiments before scaling up to larger platforms.",
    tags: ["RL Testbed", "Control"],
  },
  {
    name: "SO-101",
    image: "/images/so101.png",
    note: "Robotic arm for manipulation research",
    detail: "A robotic arm used for manipulation research, including grasping and object-handling experiments.",
    tags: ["Manipulation", "Robotic Arm"],
  },
];

export const education = [
  {
    degree: "M.Sc. in Electrical Engineering",
    logo: "/images/logos/ntnu.svg",
    org: "National Taiwan Normal University, Taipei, Taiwan",
    date: "2025 – Present",
    details: [
      "Supervisor: Dr. Saeed Saeedvand",
      "Thesis: A Novel DRL Algorithm for Humanoid Push",
      "Selected coursework: Reinforcement Learning, Deep Learning, Generative AI, Machine Learning, SLAM, and Evolutionary Computation.",
    ],
  },
  {
    degree: "B.Sc. in Computer Engineering",
    logo: "/images/logos/tabriz.svg",
    org: "University of Tabriz, Faculty of Electrical and Computer Engineering, Tabriz, Iran",
    date: "2018 – 2023",
    details: [
      "Final project: Fake News Detection using DistilBERT Pretrained Model and Transfer Learning.",
    ],
  },
];

export const experience = [
  {
    role: "Graduate Researcher — Deep Reinforcement Learning for Humanoid Robotics",
    org: "Educational Robotics Center (ERC), National Taiwan Normal University, Taipei, Taiwan",
    date: "Jan 2025 – Present",
    current: true,
    details: [
      "Develop simulation-based research workflows for humanoid control, including PPO-based control, robot-description validation, reward design, and policy evaluation in MuJoCo.",
      "Investigate THORMANG3 locomotion and push recovery, and PPO-based bimanual object manipulation with Unitree G1.",
      "Study policy robustness using external disturbances, mass and friction variation, and sensor noise as methods relevant to sim-to-real transfer.",
    ],
  },
  {
    role: "Research Intern — Deep Reinforcement Learning",
    org: "Educational Robotics Center, National Taiwan Normal University, Taipei, Taiwan",
    date: "Aug 2024 – Jan 2025",
    details: [
      "Developed PPO training pipelines for robot control in GPU-parallel physics simulation using NVIDIA Isaac Gym and Isaac Sim.",
      "Studied policy generalization across environment and dynamics variations, with a focus on sim-to-real transfer.",
    ],
  },
  {
    role: "Artificial Intelligence Researcher",
    org: "Sobh Parlar Asia Industrial Co., Tabriz, Iran · Computer Vision for Industrial Inspection",
    date: "Aug 2022 – Oct 2022",
    details: [
      "Built an automated optical inspection system for PCB manufacturing using computer vision and deep learning to identify component and solder-joint defects.",
      "Implemented front-of-board component inspection and reverse-side solder inspection in a two-stage industrial monitoring pipeline.",
    ],
  },
];

export const teaching = [
  { title: "Teaching Assistant — Simultaneous Localization and Mapping (SLAM)", org: "National Taiwan Normal University · Course lecturer: Dr. Saeed Saeedvand", date: "Sep 2026 – Present" },
  { title: "Engineering Probability and Statistics", org: "University of Tabriz · Dr. Seyed Amir Mortazavi", date: "Sep – Dec 2023" },
  { title: "Software Engineering I", org: "University of Tabriz · Dr. Leili Farzinvash", date: "Sep – Dec 2023" },
  { title: "Algorithm Design", org: "University of Tabriz · Dr. Pedram Salehpour", date: "Feb – Jun 2023" },
  { title: "Linear Algebra and its Applications", org: "University of Tabriz · Dr. Seyed Amir Mortazavi", date: "Apr 2021 – Sep 2022" },
  { title: "Discrete Mathematics", org: "University of Tabriz · Dr. Seyed Amir Mortazavi", date: "Jan 2021 – May 2022" },
];

export const publications = [
  {
    year: "2026",
    title: "Curriculum-Based Learning Multi Industrial Object Reorientation with a Dual-Arm Humanoid Robot",
    meta: "S. Mokhtari Laleh · 3rd International Conference on Intelligent Digital Systems and Sustainable Technology (ICIDST 2026)",
    badge: "Accepted",
    type: "paper",
    featured: true,
  },
  {
    year: "2024",
    title: "Transfer Learning-Based Face Mask Detection System",
    meta: "S. Mokhtari Laleh · 9th Advanced Engineering Days (AED), Mersin University, Türkiye · Sep 2024",
    badge: "Published",
    type: "paper",
  },
  {
    year: "2022",
    title: "Python Webinar",
    meta: "Lecturer, University of Tabriz, online · Jul 2022",
    badge: "Talk",
    type: "talk",
  },
];

export const skills = [
  { label: "Programming", value: "Python, C/C++, Java; NumPy and Pandas." },
  { label: "ML & DL", value: "PyTorch, TensorFlow/Keras, Hugging Face Transformers, scikit-learn, OpenCV; CNNs, transformer fine-tuning, transfer learning, classification, regression, and recommendation." },
  { label: "RL & Deep RL", value: "PPO, SAC, Q-learning, Double Q-learning, SARSA, Expected SARSA; reward design, curriculum learning, policy evaluation; Gymnasium and Stable-Baselines3." },
  { label: "Robotics & Sim", value: "MuJoCo, NVIDIA Isaac Gym, Isaac Sim, Isaac Lab; URDF/MJCF modeling, inverse kinematics, PD control, domain randomization, and disturbance testing." },
  { label: "Navigation", value: "Occupancy-grid SLAM, LiDAR, A*/Theta* planning, artificial potential fields, Pure Pursuit, Bayesian filtering (EKF/UKF/particle), and frontier exploration." },
  { label: "Tools", value: "Git, Linux, Conda, CUDA, TensorBoard, and LaTeX." },
];

export const additionalProjects = [
  { label: "Computer Vision", value: "CNN-based brain-tumor detection from MRI, sign-language and dynamic-gesture recognition, and basketball video analysis." },
  { label: "NLP & Transformers", value: "DistilBERT fine-tuning for fake-news detection; trigram language modeling with Katz back-off on the Brown Corpus." },
  { label: "Applied ML", value: "Diabetes-risk prediction, house-price regression with feature engineering, and a grocery recommendation system." },
  { label: "Bioinformatics", value: "Single-cell RNA-seq analysis with Scanpy, including QC, normalization, dimensionality reduction, Leiden clustering, and cross-dataset integration." },
];

export const tests = [
  "TOEFL iBT: 109/120 (Apr 2024) — Reading 30, Listening 29, Writing 27, Speaking 23.",
  "GRE General (Aug 2023) — Quantitative 168, Verbal 162, Analytical Writing 4.0.",
  "DeepLearning.AI — Linear Algebra for ML and Data Science; Supervised ML: Regression and Classification; AI For Everyone.",
  "University of Michigan — Python Data Structures; Programming for Everybody. UC Santa Cruz — C for Everyone.",
];

// flag: "lion-sun" renders the custom historic Iranian Lion-and-Sun emblem;
// anything else is treated as a literal emoji flag.
export const languages = [
  { name: "English", level: "Fluent", flag: "🇬🇧" },
  { name: "Azerbaijani", level: "Native", flag: "🇦🇿" },
  { name: "Persian / Farsi", level: "Native", flag: "lion-sun" },
  { name: "Turkish", level: "Fluent", flag: "🇹🇷" },
];

export const service = [
  "Reviewer, ICIDST 2026 (International Conference on Intelligent Digital Systems and Sustainable Technology).",
  "Computer Engineering Association, University of Tabriz (2021–2022).",
  "Logisia Magazine (2020–2021).",
];

export const references = [
  {
    name: "Prof. Hansjoerg (Jacky) Baltes",
    title: "Professor",
    dept: "Department of Electrical Engineering",
    org: "National Taiwan Normal University",
    email: "jacky.baltes@ntnu.edu.tw",
    phone: "+886 (2) 7734-3624",
    photo: "/images/prof-baltes.jpg",
    relation: "Reference",
  },
  {
    name: "Prof. Saeed Saeedvand",
    title: "Assistant Professor",
    dept: "Educational Robotics Center (ERC)",
    org: "National Taiwan Normal University",
    email: "saeedvand@ntnu.edu.tw",
    phone: "+886-2-7749-3541",
    photo: "/images/prof-saeedvand.jpg",
    relation: "Supervisor",
  },
];

// Featured / selected research projects — matched to repos on GitHub by slug where available.
export const featuredProjects = [
  {
    slug: "thormang3-deep-rl-locomotion",
    cover: { image: "/images/thormang3.png" },
    owner: "salarrobot",
    title: "Humanoid Locomotion & Push Recovery",
    tagline: "Learning · Humanoid",
    desc: "RL pipeline for a 29-DoF humanoid comparing on-policy PPO with off-policy SAC. Corrected inertial parameters, built an automated stand-hold validator, and engineered a 13-term reward for locomotion and push recovery with domain randomization.",
    tags: ["MuJoCo", "Stable-Baselines3", "PPO", "SAC"],
  },
  {
    slug: "AMRN",
    cover: { icon: "route" },
    owner: "salarrobot",
    title: "AMRN — Advanced Mobile Robot Navigation",
    tagline: "Autonomous Systems",
    desc: "Integrated 2D navigation stack connecting path planning, SLAM, and control in a 20 Hz closed loop.",
    tags: ["SLAM", "Planning", "Control"],
  },
  {
    slug: "bayesian-localization-comparison",
    cover: { icon: "crosshair" },
    owner: "salarrobot",
    title: "Bayesian Robot Localization Benchmark",
    tagline: "State Estimation",
    desc: "Compared four Bayesian localization algorithms — histogram filter, EKF, UKF, and particle filter — on shared simulated motion and sensor data.",
    tags: ["EKF", "UKF", "Particle Filter"],
  },
  {
    slug: "DRCE",
    cover: { icon: "network" },
    owner: "salarrobot",
    title: "DRCE — Dual-Robot Cooperative Exploration",
    tagline: "Multi-Robot Systems",
    desc: "Dual-robot exploration framework with shared mapping and comparative evaluation of exploration strategies.",
    tags: ["Multi-robot", "Shared Mapping"],
  },
  {
    slug: "MuJoCo_humanoid-locomotion-benchmark",
    cover: { icon: "chart" },
    owner: "salarrobot",
    title: "Reinforcement Learning Benchmarks",
    tagline: "Open-Source RL",
    desc: "Continuous control: compared PPO, TRPO, and A3C for MuJoCo humanoid locomotion. Discrete control: Gymnasium Taxi benchmark with action masking across Q-learning, Double Q-learning, SARSA, and Expected SARSA.",
    tags: ["Continuous & Discrete RL"],
  },
  {
    slug: null,
    cover: { icon: "cpu" },
    owner: "salarrobot",
    title: "SML-Q1 Raptor — Quadruped Robot",
    tagline: "Hardware Build",
    desc: "Quadruped robot project involving CAD, URDF modeling, Raspberry Pi Pico 2, and MG90D servos.",
    tags: ["CAD", "URDF", "Embedded"],
  },
];

// Chips drawn from the skills listed on the CV (grouped for the home page).
export const skillGroups = [
  { icon: "code", label: "Programming", chips: ["Python", "C / C++", "Java", "NumPy", "Pandas"] },
  { icon: "layers", label: "ML & deep learning", chips: ["PyTorch", "TensorFlow / Keras", "Hugging Face", "scikit-learn", "OpenCV"] },
  { icon: "gamepad", label: "Reinforcement learning", chips: ["PPO", "SAC", "Q-learning", "SARSA", "Stable-Baselines3", "Gymnasium"] },
  { icon: "cog", label: "Robotics & simulation", chips: ["MuJoCo", "Isaac Gym", "Isaac Sim", "Isaac Lab", "URDF / MJCF"] },
  { icon: "compass", label: "Navigation", chips: ["SLAM", "LiDAR", "A* / Theta*", "EKF / UKF", "Particle filter"] },
  { icon: "wrench", label: "Tools", chips: ["Git", "Linux", "Conda", "CUDA", "TensorBoard", "LaTeX"] },
];

// Short dated updates for the home page. The newest videos are added automatically.
export const news = [
  { date: "2026-09", icon: "teaching", text: "Started as Teaching Assistant for SLAM at National Taiwan Normal University." },
  { date: "2026", icon: "paper", text: "Paper on curriculum-based dual-arm object reorientation accepted at ICIDST 2026." },
  { date: "2025-01", icon: "lab", text: "Joined the Educational Robotics Center (ERC) Lab as a graduate researcher." },
];
