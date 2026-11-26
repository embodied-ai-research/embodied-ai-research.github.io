// Publication metadata, contribution notes, official links, figures and demo previews.
// Only explicitly confirmed contribution roles are displayed.
export const ME = "J. Li";

export const publications = [
  {
    "id": "li2026manipscope",
    "title": "ManipScope: A Diagnostic Benchmark for Instruction Following and Generalization in Robotic Manipulation",
    "authors": [
      "J. Li",
      "Y. Li",
      "C. Xu",
      "Q. Liu",
      "H. Wang",
      "Z. Deng",
      "J. Qin"
    ],
    "venue": "arXiv preprint arXiv:2611.27305",
    "venueShort": "arXiv",
    "year": 2026,
    "links": {
      "arxiv": "https://arxiv.org/abs/2611.27305",
      "pdf": "https://arxiv.org/pdf/2611.27305",
      "project": "https://embodied-ai-research.github.io/ManipScope_webpage/",
      "code": "https://github.com/USTC-AIR-Lab/ManiScope",
      "evaluate": "https://embodied-ai-research.github.io/ManipScope_webpage/participate/",
      "leaderboard": "https://embodied-ai-research.github.io/ManipScope_webpage/leaderboard/"
    },
    "bibtex": {
      "type": "misc",
      "author": "Li, Jiacheng and Li, Yaping and Xu, Congsheng and Liu, Qingchen and Wang, Haonan and Deng, Zhijie and Qin, Jiahu",
      "eprint": "2611.27305",
      "archivePrefix": "arXiv",
      "primaryClass": "cs.RO",
      "url": "https://arxiv.org/abs/2611.27305"
    },
    "teaser": {
      "en": {
        "src": "./assets/media/teasers/li2026manipscope-en.svg",
        "alt": "ManipScope: six simulation task families, a shared evaluation protocol, and diagnostics that distinguish target selection from task completion."
      },
      "zh": {
        "src": "./assets/media/teasers/li2026manipscope-zh.svg",
        "alt": "ManipScope：六类仿真任务、统一评测协议，以及区分目标选择与任务完成的诊断。"
      }
    }
  },
  {
    "id": "li2026shape",
    "title": "SHAPE: Discrete Supervision and Parallel Continuous Streams for Learning Dexterous Manipulation from Egocentric Human Data",
    "authors": [
      "Y. Li",
      "Z. Liu",
      "J. Li",
      "Y. Yang",
      "W. Yue",
      "M. Ye",
      "X. Liu",
      "Y. Chen",
      "H. He",
      "Q. Zhang",
      "H. Wang",
      "D. Lin",
      "Z. Deng"
    ],
    "venue": "arXiv preprint",
    "venueShort": "arXiv",
    "year": 2026,
    "links": {
      "arxiv": "https://arxiv.org/abs/2611.24585",
      "project": "https://li-yaping.github.io/SHAPE/",
      "pdf": "https://arxiv.org/pdf/2611.24585"
    },
    "bibtex": {
      "type": "misc",
      "eprint": "2611.24585",
      "archivePrefix": "arXiv",
      "primaryClass": "cs.RO"
    },
    "teaser": {
      "en": {
        "src": "./assets/media/teasers/li2026shape-en.svg",
        "alt": "SHAPE learns with discrete action supervision and a shared flow expert with parallel end-effector and joint outputs."
      },
      "zh": {
        "src": "./assets/media/teasers/li2026shape-zh.svg",
        "alt": "SHAPE 结合离散动作监督与共享流匹配专家，后者并行输出末端动作和关节动作。"
      }
    }
  },
  {
    "id": "li2026ctvam",
    "title": "CT-VAM: A Cerebello-Thalamic-Inspired Vision-Action Model for Efficient Visuomotor Control",
    "authors": [
      "J. Li",
      "Y. Guo",
      "J. Guo",
      "Q. Liu",
      "J. Qin"
    ],
    "venue": "arXiv preprint",
    "venueShort": "arXiv",
    "year": 2026,
    "links": {
      "arxiv": "https://arxiv.org/abs/2606.09572",
      "video": "https://www.bilibili.com/video/BV1qkEr68E4M/"
    },
    "bibtex": {
      "type": "article",
      "journal": "arXiv preprint arXiv:2606.09572"
    },
    "contribution": "co-first",
    "teaser": {
      "en": {
        "src": "./assets/media/teasers/li2026ctvam-en.svg",
        "alt": "CT-VAM · Vision + proprioception → TARS action routing → Flow-based actions"
      },
      "zh": {
        "src": "./assets/media/teasers/li2026ctvam-zh.svg",
        "alt": "CT-VAM · 视觉与本体感知 → TARS 动作路由 → 流模型生成动作"
      }
    }
  },
  {
    "id": "li2026gpbound",
    "title": "Toward Reliable Probabilistic Robustness: A Nonconservative Uncertainty Bound for Gaussian Processes With Applications to Constrained Motion Control",
    "authors": [
      "J. Li",
      "Q. Liu",
      "Q. Ma",
      "M. Li",
      "J. Qin"
    ],
    "venue": "IEEE Transactions on Control Systems Technology",
    "venueShort": "TCST",
    "year": 2026,
    "links": {
      "publisher": "https://ieeexplore.ieee.org/document/11409465",
      "video": "https://www.bilibili.com/video/BV1TF4m1A7eC/"
    },
    "bibtex": {
      "type": "article",
      "journal": "IEEE Transactions on Control Systems Technology",
      "doi": "10.1109/TCST.2026.3663686",
      "volume": "34",
      "number": "3",
      "pages": "1367--1380"
    },
    "teaser": {
      "en": {
        "src": "./assets/media/teasers/li2026gpbound-en.svg",
        "alt": "NCUB · GP observations → Local uncertainty bound → Constrained control"
      },
      "zh": {
        "src": "./assets/media/teasers/li2026gpbound-zh.svg",
        "alt": "NCUB · 高斯过程观测 → 局部不确定性界 → 约束运动控制"
      }
    }
  },
  {
    "id": "guo2026dgacmp",
    "title": "DG-ACMP: Deformation-Guided Motion Planning with Acceptable Contacts for Manipulators in Cluttered Environments",
    "authors": [
      "Y. Guo",
      "J. Li",
      "Q. Liu",
      "W. Fu",
      "J. Qin",
      "Y. Kang"
    ],
    "venue": "IEEE Robotics and Automation Letters",
    "venueShort": "RA-L",
    "year": 2026,
    "links": {
      "publisher": "https://ieeexplore.ieee.org/document/11479852",
      "video": "https://www.bilibili.com/video/BV1YP9TBGEzr/"
    },
    "bibtex": {
      "type": "article",
      "journal": "IEEE Robotics and Automation Letters",
      "doi": "10.1109/LRA.2026.3683317",
      "volume": "11",
      "number": "6",
      "pages": "7046--7053"
    },
    "teaser": {
      "en": {
        "src": "./assets/media/teasers/guo2026dgacmp-en.svg",
        "alt": "DG-ACMP · Deformation field → Contact-force model → Trajectory optimization"
      },
      "zh": {
        "src": "./assets/media/teasers/guo2026dgacmp-zh.svg",
        "alt": "DG-ACMP · 形变场 → 接触力估计 → 轨迹优化"
      }
    }
  },
  {
    "id": "jiang2026stgp",
    "title": "Enhancing Mapping Consistency for Motion Consistency: Spatio-Temporal Gaussian Process Maps for Autonomous Navigation in Dynamic Environments",
    "authors": [
      "Z. Jiang",
      "J. Li",
      "Q. Liu",
      "J. Qin"
    ],
    "venue": "IEEE Robotics and Automation Letters",
    "venueShort": "RA-L",
    "year": 2026,
    "links": {
      "publisher": "https://ieeexplore.ieee.org/document/11614467",
      "video": "https://www.bilibili.com/video/BV1WxN36XEQB/"
    },
    "bibtex": {
      "type": "article",
      "journal": "IEEE Robotics and Automation Letters",
      "doi": "10.1109/LRA.2026.3715028",
      "volume": "11",
      "number": "9",
      "pages": "10664--10671"
    },
    "contribution": "co-first",
    "teaser": {
      "en": {
        "src": "./assets/media/teasers/jiang2026stgp-en.svg",
        "alt": "BU-STGP · Spatial + temporal GPs → Bayesian SDF update → Motion replanning"
      },
      "zh": {
        "src": "./assets/media/teasers/jiang2026stgp-zh.svg",
        "alt": "BU-STGP · 空间与时间高斯过程 → 贝叶斯距离场更新 → 运动重规划"
      }
    }
  },
  {
    "id": "ma2026dtcbf",
    "title": "Enhanced Safe Control for Arbitrary Relative Degree: A Generalized Discrete-Time CBF Approach",
    "authors": [
      "Q. Ma",
      "J. Li",
      "Q. Liu",
      "J. Qin",
      "J. Sun"
    ],
    "venue": "Automatica, vol. 189, 113026",
    "venueShort": "Automatica",
    "year": 2026,
    "links": {
      "publisher": "https://www.sciencedirect.com/science/article/pii/S0005109826002104"
    },
    "bibtex": {
      "type": "article",
      "journal": "Automatica",
      "volume": "189",
      "pages": "113026",
      "doi": "10.1016/j.automatica.2026.113026"
    },
    "contribution": "corresponding",
    "teaser": {
      "en": {
        "src": "./assets/media/teasers/ma2026dtcbf-en.svg",
        "alt": "GD-CBF · Discrete dynamics → Predictive safety horizon → Safe control input"
      },
      "zh": {
        "src": "./assets/media/teasers/ma2026dtcbf-zh.svg",
        "alt": "GD-CBF · 离散系统动力学 → 安全预测时域 → 安全控制输入"
      }
    }
  },
  {
    "id": "li2024humanswarm",
    "title": "Game-Based Approximate Optimal Motion Planning for Safe Human-Swarm Interaction",
    "authors": [
      "M. Li",
      "J. Qin",
      "J. Li",
      "Q. Liu",
      "Y. Shi",
      "Y. Kang"
    ],
    "venue": "IEEE Transactions on Cybernetics, 54(10): 5649–5660",
    "venueShort": "T-CYB",
    "year": 2024,
    "links": {
      "publisher": "https://ieeexplore.ieee.org/document/10378739"
    },
    "bibtex": {
      "type": "article",
      "journal": "IEEE Transactions on Cybernetics",
      "volume": "54",
      "number": "10",
      "pages": "5649--5660",
      "doi": "10.1109/TCYB.2023.3340659"
    },
    "teaser": {
      "en": {
        "src": "./assets/media/teasers/li2024humanswarm-en.svg",
        "alt": "Human–swarm control · Human command → Leader–follower game → Safety correction"
      },
      "zh": {
        "src": "./assets/media/teasers/li2024humanswarm-zh.svg",
        "alt": "Human–swarm control · 人类操控指令 → 领导者与跟随者博弈 → 安全控制修正"
      }
    }
  },
  {
    "id": "li2023uscbf",
    "title": "Robust Safe Learning and Control in an Unknown Environment: An Uncertainty-Separated Control Barrier Function Approach",
    "authors": [
      "J. Li",
      "Q. Liu",
      "W. Jin",
      "J. Qin",
      "S. Hirche"
    ],
    "venue": "IEEE Robotics and Automation Letters, 8(10): 6539–6546",
    "venueShort": "RA-L",
    "year": 2023,
    "links": {
      "publisher": "https://ieeexplore.ieee.org/document/10232876",
      "video": "https://www.bilibili.com/video/BV1aj42197G2/"
    },
    "bibtex": {
      "type": "article",
      "journal": "IEEE Robotics and Automation Letters",
      "volume": "8",
      "number": "10",
      "pages": "6539--6546",
      "doi": "10.1109/LRA.2023.3309130"
    },
    "contribution": "co-first",
    "teaser": {
      "en": {
        "src": "./assets/media/teasers/li2023uscbf-en.svg",
        "alt": "US-CBF · Noisy observations → Separate uncertainties → Barrier-based control"
      },
      "zh": {
        "src": "./assets/media/teasers/li2023uscbf-zh.svg",
        "alt": "US-CBF · 含噪观测 → 分离不确定性 → 屏障函数安全控制"
      }
    }
  }
];
