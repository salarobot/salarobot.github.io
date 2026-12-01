export const profile = {
  name: "Salar Mokhtari Laleh",
  tagline: "Reinforcement Learning and Deep RL · Humanoid & Mobile Robotics · Embodied AI",
  location: "Taipei, Taiwan",
  phone: "+886 (921) 110-193",
  email: "salarmokhtari0@gmail.com",
  website: "salarobot.github.io",
  githubAccounts: ["salarobot", "salarrobot"],
  linkedin: "https://www.linkedin.com/in/salar-mokhtari-laleh",
  cvPath: "/cv/Resume_Salar_Mokhtari_Laleh.pdf",
  photo: "/images/photo.jpg",
  summary:
    "M.Sc. researcher in Electrical Engineering at National Taiwan Normal University (Educational Robotics Center), focusing on reinforcement learning for humanoid and mobile robots. Also a Research Assistant at Academia Sinica, working with the SO-101 robotic arm. Experience spans physics simulation, robot modeling, reward design, policy training, and evaluation, complemented by computer vision, NLP, transformer models, and industrial inspection. Research interests include robust robot learning, bimanual manipulation, and sim-to-real transfer.",
  status: {
    label: "Current appointment",
    title: "Research Assistant",
    org: "Academia Sinica — SO-101 Robotic Arm",
  },
  stats: [
    { num: "29", label: "DoF Humanoid" },
    { num: "13", label: "Term Reward" },
    { num: "20 Hz", label: "Control Loop" },
  ],
};

export const socials = [
  { key: "github-salarrobot", icon: "github", label: "GitHub", value: "@salarrobot", href: "https://github.com/salarrobot" },
  { key: "github-salarobot", icon: "github", label: "GitHub", value: "@salarobot", href: "https://github.com/salarobot" },
  { key: "linkedin", icon: "linkedin", label: "LinkedIn", value: "salar-mokhtari-laleh", href: "https://www.linkedin.com/in/salar-mokhtari-laleh" },
  { key: "email", icon: "mail", label: "Email", value: "salarmokhtari0@gmail.com", href: "mailto:salarmokhtari0@gmail.com" },
  { key: "phone", icon: "phone", label: "Phone", value: "+886 (921) 110-193", href: "tel:+886921110193" },
  { key: "location", icon: "map-pin", label: "Location", value: "Taipei, Taiwan", href: null },
];

export const researchInterests = [
  { title: "Robot Learning & Deep RL", desc: "Policy optimization, reward design, and curriculum learning for continuous control." },
  { title: "Humanoid Locomotion & Control", desc: "Learning stable locomotion and recovery from disturbance on high-DoF humanoids." },
  { title: "Robust Sim-to-Real Transfer", desc: "Dynamics randomization, mass/friction variation, and sensor-noise robustness." },
  { title: "Manipulation & Bimanual Skills", desc: "Coordinated dual-arm control for industrial object manipulation." },
  { title: "Embodied AI & World Models", desc: "Research interests in physically grounded representations and planning." },
  { title: "SLAM & Autonomous Navigation", desc: "Mapping, localization, path planning, and closed-loop control." },
];

export const education = [
  {
    degree: "M.Sc. in Electrical Engineering",
    org: "National Taiwan Normal University, Taipei, Taiwan",
    date: "2025 – Present",
    details: [
      "Supervisor: Dr. Saeed Saeedvand",
      "Selected coursework: Reinforcement Learning, Deep Learning, Generative AI, Machine Learning, SLAM, and Evolutionary Computation.",
    ],
  },
  {
    degree: "B.Sc. in Computer Engineering",
    org: "University of Tabriz, Faculty of Electrical and Computer Engineering, Tabriz, Iran",
    date: "2018 – 2023",
    details: [
      "Final project: Fake News Detection using DistilBERT Pretrained Model and Transfer Learning.",
    ],
  },
];

export const experience = [
  {
    role: "Research Assistant — SO-101 Robotic Arm",
    org: "Academia Sinica, Taipei, Taiwan",
    date: "Present",
    current: true,
    details: ["Contribute to robotics research involving the SO-101 robot arm."],
  },
  {
    role: "Graduate Researcher — Robot Learning",
    org: "Educational Robotics Center, National Taiwan Normal University, Taipei, Taiwan",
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
  },
  {
    year: "2024",
    title: "Transfer Learning-Based Face Mask Detection System",
    meta: "S. Mokhtari Laleh · 9th Advanced Engineering Days (AED), Mersin University, Türkiye · Sep 2024",
  },
  {
    year: "2022",
    title: "Python Webinar",
    meta: "Lecturer, University of Tabriz, online · Jul 2022",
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

export const languages = "English (fluent); Azerbaijani and Persian/Farsi (native); Turkish (fluent).";

export const service = [
  "Reviewer, ICIDST 2026 (International Conference on Intelligent Digital Systems and Sustainable Technology).",
  "Computer Engineering Association, University of Tabriz (2021–2022).",
  "Logisia Magazine (2020–2021).",
];

// Featured / selected research projects — matched to repos on GitHub by slug where available.
export const featuredProjects = [
  {
    slug: "thormang3-deep-rl-locomotion",
    owner: "salarrobot",
    title: "Humanoid Locomotion & Push Recovery",
    tagline: "Learning · Humanoid",
    desc: "RL pipeline for a 29-DoF humanoid comparing on-policy PPO with off-policy SAC. Corrected inertial parameters, built an automated stand-hold validator, and engineered a 13-term reward for locomotion and push recovery with domain randomization.",
    tags: ["MuJoCo", "Stable-Baselines3", "PPO", "SAC"],
  },
  {
    slug: null,
    owner: "salarrobot",
    title: "Dual-Arm Humanoid Manipulation",
    tagline: "Manipulation Research",
    desc: "Curriculum-based deep reinforcement learning for industrial multi-object reorientation and flipping with a dual-arm humanoid robot.",
    tags: ["Dual-arm", "Curriculum RL", "Reward Design"],
  },
  {
    slug: "AMRN",
    owner: "salarrobot",
    title: "AMRN — Advanced Mobile Robot Navigation",
    tagline: "Autonomous Systems",
    desc: "Integrated 2D navigation stack connecting path planning, SLAM, and control in a 20 Hz closed loop.",
    tags: ["SLAM", "Planning", "Control"],
  },
  {
    slug: "bayesian-localization-comparison",
    owner: "salarrobot",
    title: "Bayesian Robot Localization Benchmark",
    tagline: "State Estimation",
    desc: "Compared four Bayesian localization algorithms — histogram filter, EKF, UKF, and particle filter — on shared simulated motion and sensor data.",
    tags: ["EKF", "UKF", "Particle Filter"],
  },
  {
    slug: "DRCE",
    owner: "salarrobot",
    title: "DRCE — Dual-Robot Cooperative Exploration",
    tagline: "Multi-Robot Systems",
    desc: "Dual-robot exploration framework with shared mapping and comparative evaluation of exploration strategies.",
    tags: ["Multi-robot", "Shared Mapping"],
  },
  {
    slug: "MuJoCo_humanoid-locomotion-benchmark",
    owner: "salarrobot",
    title: "Reinforcement Learning Benchmarks",
    tagline: "Open-Source RL",
    desc: "Continuous control: compared PPO, TRPO, and A3C for MuJoCo humanoid locomotion. Discrete control: Gymnasium Taxi benchmark with action masking across Q-learning, Double Q-learning, SARSA, and Expected SARSA.",
    tags: ["Continuous & Discrete RL"],
  },
  {
    slug: null,
    owner: "salarrobot",
    title: "SML-Q1 Raptor — Quadruped Robot",
    tagline: "Hardware Build",
    desc: "Quadruped robot project involving CAD, URDF modeling, Raspberry Pi Pico 2, and MG90D servos.",
    tags: ["CAD", "URDF", "Embedded"],
  },
];
