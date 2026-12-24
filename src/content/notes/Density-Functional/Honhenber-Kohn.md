---
title_en: "Hohenberg-Kohn Theorem"
title_zh: "Hohenberg-Kohn 定理"
summary_en: "Notes on the Hohenberg-Kohn theorem, its one-to-one correspondence between external potentials and ground-state electron densities, and the uniqueness of the external potential."
summary_zh: "从外部势函数的等价关系出发，利用变分原理证明 Hohenberg-Kohn 定理的单射性与满射性，并补充讨论相同基态波函数对应的外部势之间的关系。"
category_en: "Computational Physics"
category_zh: "计算物理"
draft: false
---

# Honhenber-Kohn 定理

**Hohenberg--Kohn 定理：**

对于给定粒子间相互作用的电子系统，基态电子密度集合
$\mathcal D$ 与外部势函数的等价类集合 $\mathcal V/\sim$
之间存在双射，即存在定义良好的算子映射

$$
\mathcal F:\mathcal V/\sim\longrightarrow\mathcal D.
$$

**证明：**

**(1) 等价关系的建立。**

在外部势函数集合 $\mathcal V$ 上定义二元关系

$$
v_1\sim v_2
\quad\Longleftrightarrow\quad
\exists C\in\mathbb R,\quad
v_1(\mathbf r)=v_2(\mathbf r)+C.
$$

容易验证，该关系满足自反性、对称性和传递性，因此
$\sim$ 是 $\mathcal V$ 上的等价关系，从而商集合
$\mathcal V/\sim$ 定义良好。

**(2) 映射的定义。**

对于任意等价类 $[v]\in\mathcal V/\sim$，其对应的外部势
确定体系的基态电子密度 $n_v(\mathbf r)$。因此定义映射

$$
\mathcal F:\mathcal V/\sim\longrightarrow\mathcal D,
\qquad
[v]\mapsto n_v(\mathbf r).
$$

由于相差一个加法常数的外部势仅使体系哈密顿量整体平移
一个常数，不改变其基态波函数及电子密度，因此上述映射
定义良好。

**(3) 单射性的证明。**

假设

$$
\mathcal F[v_1]=\mathcal F[v_2] = n_0(\textbf{r}),
$$

即两个外部势对应相同的基态电子密度
$n_1(\mathbf r)=n_2(\mathbf r)=n_0(\mathbf r)$。

我们有，

若 $v_1\not\sim v_2$，我们得到两个基态波函数$\ket{\psi_1},\ket{\psi_2}$,

$$
E_\text{gs}^1 = \braket{\psi_1|H_\text{int} + v_1|\psi_1} = \braket{H_\text{int}}_1 + \int d^3 r n_0(\textbf{r})v_1(\textbf{r})
$$

$$
E_\text{gs}^1 < \braket{\psi_2|H_\text{int} + v_1|\psi_2} = \braket{H_\text{int}}_2 + \int d^3 r n_0(\textbf{r})v_1(\textbf{r})
$$

$$
E_\text{gs}^2 = \braket{\psi_2|H_\text{int} + v_2|\psi_2}= \braket{H_\text{int}}_2 + \int d^3 r n_0(\textbf{r})v_2(\textbf{r})
$$

$$
E_\text{gs}^2 < \braket{\psi_1|H_\text{int} + v_1|\psi_1}= \braket{H_\text{int}}_1 + \int d^3 r n_0(\textbf{r})v_1(\textbf{r})
$$

$$
E^1_\text{gs}<
E^2_\text{gs}+\int n_0(\mathbf r)
[v_1(\mathbf r)-v_2(\mathbf r)]\,d\mathbf r,
$$

以及

$$
E^2_\text{gs}<
E^1_\text{gs}+\int n_0(\mathbf r)
[v_2(\mathbf r)-v_1(\mathbf r)]\,d\mathbf r.
$$

将两式相加，得到

$$
E^1_\text{gs}+E^2_\text{gs}<E^1_\text{gs}+E^2_\text{gs},
$$

产生矛盾。因此

$$
\mathcal F[v_1]=\mathcal F[v_2]
\Longrightarrow [v_1]=[v_2].
$$

故 $\mathcal F$ 为单射。

**(4) 满射性的证明。**

根据基态电子密度集合 $\mathcal D$ 的定义，对于任意
$n\in\mathcal D$，必然存在某个外部势 $v\in\mathcal V$，
使得

$$
n(\mathbf r)=n_v(\mathbf r)=\mathcal F[v].
$$

因此

$$
\forall n\in\mathcal D,\quad
\exists [v]\in\mathcal V/\sim,\quad
\mathcal F[v]=n.
$$

故 $\mathcal F$ 为满射。**事实上 ，满射不证自明。因为自然界，不可能产生一个产生不了的电荷密度。一个物理上实际存在的对象，必然属于物理上可实现的对象集合。就像“你不可能不是你”。自然界可以很复杂，但它不能不自然。**

综上，$\mathcal F$ 既是单射又是满射，因此

$$
\boxed{
\mathcal F:\mathcal V/\sim\longrightarrow\mathcal D
\quad\text{为双射}.
}
$$

**补充说明：相同基态波函数的情形。**

假设两个哈密顿量具有相同的基态波函数 $|\Psi_0\rangle$，即

$$
H_1|\Psi_0\rangle=E_1|\Psi_0\rangle,
\qquad
H_2|\Psi_0\rangle=E_2|\Psi_0\rangle.
$$

对于给定的粒子间相互作用，两个哈密顿量可写为

$$
H_i=T+W+\sum_{j=1}^{N}v_i(\mathbf r_j),
$$

其中 $T$ 和 $W$ 分别表示动能算符和粒子间相互作用算符。将两个本征方程相减，得到

$$
\sum_{j=1}^{N}
[v_1(\mathbf r_j)-v_2(\mathbf r_j)]
|\Psi_0\rangle
=(E_1-E_2)|\Psi_0\rangle.
$$

因此，外部势之差对应的多体势能算符以 $|\Psi_0\rangle$ 为本征态，其本征值为 $E_1-E_2$。

位置表象下，上式等价于

$$
\sum_{j=1}^{N}
[v_1(\mathbf r_j)-v_2(\mathbf r_j)]
\Psi_0(\vec{r}_1,...,\vec{r}_N)
=(E_1-E_2)\Psi_0(\vec{r}_1,...,\vec{r}_N).
$$

对于具有物理意义的构型，若 $\Psi_0(\vec r_1,\ldots,\vec r_N)\neq 0$，则可以约去波函数，得到

$$
\sum_{j=1}^{N}[v_1(\mathbf r_j)-v_2(\mathbf r_j)]
=E_1-E_2.
$$

$$
\nabla_i\sum_{j=1}^{N}[v_1(\mathbf r_j)-v_2(\mathbf r_j)]
=0.
$$

因此，

$$
v_1(\mathbf r_j)-v_2(\mathbf r_j) = C
$$

因而，

$$
E_1-E_2 = NC
$$

即两个外部势至多相差一个加法常数，从而

$$
v_1\sim v_2.
$$

当然，在动量表象或其他表象下，也可以通过算符代数得到相同结论；
但在位置表象下，该证明最为直接。

因此，**如果两个哈密顿量具有相同的基态波函数，那么它们必然属于同一个外部势等价类**。这也说明，在 HK 定理单射性的证明中，**若假设两个外部势不属于同一个等价类，则它们不可能具有相同的基态波函数。**

**证毕。**