---
title_en: 'A Modular Rust-based DFT Framework'
title_zh: '模块化 Rust DFT 计算框架'
summary_en: 'An architectural exploration of a modular electronic-structure code, separating Hamiltonian construction, eigenproblem solving, and extensible user-defined measurements.'
summary_zh: '探索模块化电子结构计算程序的总体架构，将哈密顿量构建、本征问题求解与可扩展的用户自定义测量相互分离。'
status_en: 'IN DEVELOPMENT'
status_zh: '架构设计与开发中'
category: 'SCIENTIFIC SOFTWARE'
draft: false
---

The design emphasizes a clear separation between the physical model and numerical infrastructure. The Hamiltonian-generation layer handles lattice geometry, basis construction, effective potentials, and symmetry analysis. The eigensolver layer focuses on mature numerical algorithms and symmetry-aware block structure. A measurement layer is intended to make observables and user-defined diagnostics extensible.

设计重点是物理模型与数值基础设施的清晰分离。哈密顿量构建层负责晶格几何、基底构造、有效势及对称性分析；本征求解层负责成熟数值算法与对称性适配的分块结构；测量层则致力于支持可扩展的物理观测量和用户自定义诊断。
