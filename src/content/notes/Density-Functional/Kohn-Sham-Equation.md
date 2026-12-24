---
title_en: "Kohn-Sham Equation"
title_zh: "Kohn-Sham 方程"
summary_en: "Derivation of the Kohn-Sham equation from the Hohenberg-Kohn theorem, the self-consistent field algorithm, and the physical meaning of KS orbitals."
summary_zh: "从 Hohenberg-Kohn 定理出发推导 Kohn-Sham 方程，给出自洽迭代算法，并讨论 KS 轨道的物理含义。"
category_en: "Computational Physics"
category_zh: "计算物理"
draft: false
---

# Kohn-Sham 方程

我们已经证明了 Hohenberg-Kohn 定理，由此自然得到以下两个逻辑链：

$$
\begin{aligned}
v(\mathbf r)&\Rightarrow H\Rightarrow \ket{\psi_0}\Rightarrow n(\mathbf r),\\
n(\mathbf r)&\Rightarrow v(\mathbf r)\Rightarrow H\Rightarrow \ket{\psi_0}\Rightarrow n(\mathbf r).
\end{aligned}
$$

因此，从理论上讲，对于给定相互作用形式的电子系统，在基态非简并的假设下，只要给定外部势场，我们便可以唯一确定系统的哈密顿量、基态波函数及基态电子密度。反过来，基态电子密度也唯一决定外部势场（相差一个加法常数），进而决定整个系统的哈密顿量与基态波函数。

这一关系可以概括为：

$$
v(\mathbf r)\Longleftrightarrow n_0(\mathbf r)
\Longleftrightarrow H
\Longleftrightarrow \ket{\psi_0}.
$$

于是，对于给定的外部势场 $v(\mathbf r)$，我们可以将基态波函数视为基态电子密度的泛函，即

$$
\ket{\psi_0}=\mathcal G [n_0], \quad \text{简写为} \quad \ket{\psi[n_0]}
$$

进一步，基态能量也可以写成电子密度的泛函：

$$
\begin{aligned}
E_{\mathrm{gs}}[n_0]
&=T[n_0]+V_{ee}[n_0]+V_{\mathrm{ext}}[n_0]\\
&=T[n_0]+V_{ee}[n_0]
+\int d^3r\,n_0(\mathbf r)v(\mathbf r).
\end{aligned}
$$

那么，对于基态电子密度 $n_0(\textbf{r})$，从数学角度看，属于实变函数，换言之也属于单体希尔伯特空间 $\mathcal H^1$，整理起来我们得到如下事实：

$$
n_0(\mathbf r)\in \mathcal R^1\subseteq\mathcal H^1,
$$

此外我们还有，任意单粒子问题的希尔伯特空间 $\mathcal H'\cong\mathcal H$，即两片空间完全同构。

这意味着，我们可以选取适当的完备单粒子基底，对基态电子密度进行展开。展开方案并不唯一，不同的完备基底可以给出同一电子密度的不同展开形式。一般而言，可以考虑以下两种构造方式：

第一种：直接展开电子密度

$$
n_0(\mathbf r)=\sum_\alpha c_\alpha\phi_\alpha(\mathbf r).
$$

第二种：通过单粒子轨道构造电子密度

$$
\begin{aligned}
n_0(\mathbf r)&=\sum_a f_a|\psi_a(\mathbf r)|^2,\\
\psi_a(\mathbf r)&=\sum_b c_{ab}\phi_b(\mathbf r).
\end{aligned}
$$

无论采用何种展开方案，最终得到的电子密度都必须满足相应的物理约束：

$$
\begin{cases}
n_0(\mathbf r)\in\mathbb R,\\
n_0(\mathbf r)\geq 0,\\
\displaystyle\int_{\mathbb R^3}n_0(\mathbf r)d^3r=N<\infty.
\end{cases}
$$

其中，$N$ 为系统的总电子数。

在通常的 Kohn-Sham DFT 中，我们采用第二种构造方式。其优势在于，电子密度的实数性与非负性由构造本身自动保证，而粒子数归一化则可以通过单粒子轨道的归一化条件及其占据数约束得到保证。这种构造也为后续将多电子问题映射为一组辅助单粒子方程提供了基础。明确了这样的构造结构的数学根源，接下来我们就可以在这样的构型上进行变分，推导出 KS 方程。从这一点来看 KS 轨道的物理意义跟 HF 方程完全一致。

在上述第二种构型上，我们分析，

$$
\begin{align}
E_{\mathrm{gs}}[n_0]
&=T[n_0]+V_{ee}[n_0]+V_{\mathrm{ext}}[n_0]\\
&=T[n_0]+V_{ee}[n_0]
+\int d^3r\,n_0(\mathbf r)v(\mathbf r)\\
&=F[n_0] + \int d^3r\,n_0(\mathbf r)v(\mathbf r)
\end{align}
$$

我们令：

$$
T_0[n_0]=\sum_i\int d^3 r_i f_{n_i,k_i}^*(\textbf{r}_i)\left(-\frac{\hbar^2}{2m}\nabla^2 \right)f_{n_i,k_i}(\textbf{r}_i)
$$

$$
V_{ee}^H[n_0]= \frac{1}{2}
\sum_{j\neq i}
\iint d^3r_i d^3r_j
\frac{
e^2 n_{n_i,k_i}(\textbf{r}_i) n_{n_j,k_j}(\textbf{r}_j)
}{
|\textbf{r}_i-\textbf{r}_j|
}
$$

由于 $T[n_0]$ 和 $V_{ee}[n_0]$ 的 Fock 通道都依赖于波函数的具体形式，无法直接写成 $n_0$ 的显式泛函，因而 $F$ 依旧是未知泛函，故而我们的能量泛函可以写作：

$$
\begin{align}
E_{\mathrm{gs}}[n_0]&=F[n_0] + \int d^3r\,n_0(\mathbf r)v(\mathbf r)\\
&= T_0[n_0] - T_0[n_0] + V_{ee}^H[n_0] - V_{ee}^H[n_0] + F[n_0] + \int d^3r\,n_0(\mathbf r)v(\mathbf r)\\
&= T_0[n_0] + V_{ee}^H[n_0] + \int d^3r\,n_0(\mathbf r)v(\mathbf r) + V_{xc}[n_0]
\end{align}
$$

其中，

$$
V_{xc}[n_0] = (T[n_0] - T_0[n_0]) + (V_{ee}[n_0]- V_{ee}^H[n_0])
$$

最终，我们有能量泛函，

$$
E_{\mathrm{gs}}[n_0] = T_0[n_0] + V_{ee}^H[n_0] + \int d^3r\,n_0(\mathbf r)v(\mathbf r) + V_{xc}[n_0]
$$

$V_{xc}[n_0]$ 描述了真实多体体系相对于辅助非相互作用体系的动能修正，以及除经典 Hartree 库仑作用之外的全部交换与关联效应。

改写上式，我们得到：

$$
E_{\mathrm{gs}}[n_0] = \sum_i \braket{f_{n_i,k_i}| (-\frac{\hbar^2}{2m}\nabla^2 + \frac{1}{2}\sum_{j\neq i} \frac{e^2}{|\textbf{r}_i-\textbf{r}_j|} + v(\textbf{r})|f_{n_i,k_i}} + V_{xc}[n_0]
$$

同时考虑粒子数守恒，

$$
N = \int d^3 r n_0(\textbf{r})
$$

带入上式，引入拉格朗日乘子 $\epsilon$，然后对 $n_0$ 变分取极值得到方程：

$$
\int d^3 r \left[\frac{\delta (T_0 + V_{ee}^H + V_{xc})}{\delta n_0} + v(\textbf{r})-\epsilon\right]\delta n_0 = 0
$$

代入

$$
n_0(\mathbf r)=\sum_i
f_{n_i,k_i}^*(\mathbf r)f_{n_i,k_i}(\mathbf r),
$$

计算原式，但是链导中心仅对 $f_{n_i,k_i}^*(\mathbf r)$ 变分，利用链式法则，有

$$
\begin{aligned}
\frac{\delta(T_0+V_{ee}^H+V_{xc})}
{\delta n_0(\mathbf r)}
={}&
\frac{\delta T_0}
{\delta f_{n_i,k_i}^*(\mathbf r)}
\frac{\delta f_{n_i,k_i}^*(\mathbf r)}
{\delta n_0(\mathbf r)}
\\
&+
\frac{\delta V_{ee}^H}{\delta n_0(\mathbf r)}
+
\frac{\delta V_{xc}}{\delta n_0(\mathbf r)}
\\[4pt]
={}&
-\frac{\hbar^2}{2m}
\nabla^2 f_{n_i,k_i}(\mathbf r)
\frac{1}
{f_{n_i,k_i}(\mathbf r)}
\\
&+v_H(\mathbf r)
+\frac{\delta V_{xc}[n_0]}{\delta n_0(\mathbf r)}.
\end{aligned}
$$

因此，变分方程化为

$$
\sum_i\int d^3r\,
\Bigg\{
-\frac{\hbar^2}{2m}\nabla^2 f_{n_i,k_i}(\mathbf r)
+
\left[
v_H(\mathbf r)
+
\frac{\delta V_{xc}[n_0]}{\delta n_0(\mathbf r)}
+v(\mathbf r)-\epsilon
\right]
f_{n_i,k_i}(\mathbf r)
\Bigg\}
\delta f_{n_i,k_i}^*(\mathbf r)
=0.
$$

于是我们得到：

$$
\left[-\frac{\hbar^2}{2m}\nabla^2 f_{n_i,k_i}(\mathbf r)+
v_H(\mathbf r)
+v(\mathbf r)
+\frac{\delta V_{xc}[n_0]}{\delta n_0(\mathbf r)}
\right]
f_{n_i,k_i}(\mathbf r) = \epsilon f_{n_i,k_i}(\mathbf r)
$$

或者积分形式，

$$
\begin{aligned}
\Bigg[
&-\frac{\hbar^2}{2m}\nabla^2
+\int d^3r'\,d^3r''\,
\frac{e^2 n_0(\mathbf r'')}
{|\mathbf r'-\mathbf r''|}
\delta(\mathbf r-\mathbf r')
\\
&+\int d^3r'\,v(\mathbf r')\delta(\mathbf r-\mathbf r')
\\
&+\int d^3r'\,
\frac{\delta V_{xc}[n_0]}{\delta n_0(\mathbf r')}
\delta(\mathbf r-\mathbf r')
\Bigg]f_{n_i,k_i}(\mathbf r)
\\
&=\epsilon f_{n_i,k_i}(\mathbf r).
\end{aligned}
$$

我们称，

$$
H_\text{KS}[n_0(\textbf{r})] = -\frac{\hbar^2}{2m}\nabla^2
+\int d^3r'
\frac{e^2 n_0(\mathbf r)}
{|\mathbf r'-\mathbf r|}
+v(\mathbf r)
+\int d^3r'\,
\frac{\delta V_{xc}[n_0]}{\delta n_0(\mathbf r')}
\delta(\mathbf r-\mathbf r')
$$

为 KS 哈密顿。显然他依旧依赖于 $n_0(\textbf{r})$，即我们只能通过自洽迭代求解的方式得到求解 $H_\text{KS}$ 的本征问题。求解方法如下所示。

## Kohn-Sham 自洽迭代算法

输入：初始电子密度 $n_0^{(0)}(\mathbf r)$，收敛精度 $\eta$，混合参数 $\alpha$。

输出：收敛的电子密度 $n_0(\mathbf r)$ 及 KS 本征态。

1. 令 $m \gets 0$。
2. 重复以下步骤：
   1. 根据 $n_0^{(m)}(\mathbf r)$ 构造 KS 哈密顿量 $H_{\mathrm{KS}}[n_0^{(m)}]$。
   2. 求解 KS 本征方程
      $$
      H_{\mathrm{KS}}[n_0^{(m)}]f_{n,k}^{(m)}
      =\epsilon_{n,k}^{(m)}f_{n,k}^{(m)}
      $$
   3. 根据本征态及占据数计算输出电子密度
      $$
      \widetilde n_0^{(m+1)}(\mathbf r)
      =\sum_{n,k}f_{n,k}^{\mathrm{occ}}
      |f_{n,k}^{(m)}(\mathbf r)|^2
      $$
   4. 计算密度残差
      $$
      \Delta n^{(m+1)}
      =\left\|\widetilde n_0^{(m+1)}-n_0^{(m)}\right\|
      $$
   5. 若 $\Delta n^{(m+1)}\geq\eta$，则更新输入密度
      $$
      n_0^{(m+1)}
      =(1-\alpha)n_0^{(m)}
      +\alpha\widetilde n_0^{(m+1)}
      $$
      并令 $m\gets m+1$。
3. 直到 $\Delta n^{(m+1)}<\eta$。
4. 返回 $n_0^{(m)}$，$f_{n,k}^{(m)}$，$\epsilon_{n,k}^{(m)}$。
```mermaid
flowchart TD
    start([开始])
    init["初始化电子密度<br/>n₀⁽⁰⁾(r)"]
    hamiltonian["构造 KS 哈密顿量<br/>H_KS[n₀⁽ᵐ⁾]"]
    solve["求解 KS 本征方程"]
    density["计算输出电子密度<br/>ñ₀⁽ᵐ⁺¹⁾"]
    check{"满足收敛条件？"}
    output([输出收敛结果])
    mix["密度混合"]
    update["更新输入密度<br/>并令 m ← m + 1"]

    start --> init
    init --> hamiltonian
    hamiltonian --> solve
    solve --> density
    density --> check
    check -->|是| output
    check -->|否| mix
    mix --> update
    update --> hamiltonian
```
上述算法，还可以适当接入激发态计算接口，只用改动电子密度的构造方式，保证其处于基态的正交子空间中，此时 SCF 本质上就是在基态正交空间中的基态问题。此处不再讨论。

那么，一个很自然的问题是：**KS 轨道究竟能够为我们提供哪些信息？**

- 首先，KS 轨道可以给出各个单粒子轨道对应的本征值及其本征谱，也就是我们通常计算和绘制的电子能带。但需要注意的是，这些能带是基于辅助非相互作用体系构造得到的谱学表示。其思想与 Hartree-Fock 方程有一定相似之处，但并不意味着 DFT 所输出的 KS 能带就对应于真实多体电子体系的电子激发谱。因此，更准确地说，它是一种辅助谱学表示。
- 其次，KS 本征矢量可以用于构造电子基态密度分布 $n_0(\mathbf r)$。按照前面介绍的构造方法，我们可以通过占据的 KS 轨道得到
  $$
  n_0(\mathbf r)
  =
  \sum_{n,k}f_{n,k}^{\mathrm{occ}}
  \left|f_{n,k}(\mathbf r)\right|^2.
  $$
- 最后，KS 轨道还可以用于计算一系列依赖于基态电子密度的物理量，例如：
  - 电荷密度分布：
    $$
    \rho(\mathbf r)=-e n_0(\mathbf r).
    $$
  - 局域区域内的电子数：
    $$
    N_\Omega=\int_\Omega n_0(\mathbf r)\,d^3r.
    $$
  - Hartree 静电势：
    $$
    V_H(\mathbf r)=\frac{e^2}{4\pi\varepsilon_0}
    \int \frac{n_0(\mathbf r')}{|\mathbf r-\mathbf r'|}\,d^3r'.
    $$

由此可以看出，KS-DFT 的核心目标并不是直接求解真实多体基态波函数，而是通过求解一组辅助单粒子方程，获得尽可能准确的基态电子密度。换言之，**KS-DFT 所追求的核心结果是基态电子密度，而不是基态多体波函数本身。** 这意味着，对由 KS 轨道组成的 Slater 行列式进行量子力学测量，直接将之作为材料真实的可观测效应，是没有任何物理依据的。

当然，根据 Hohenberg-Kohn 定理，在给定相互作用形式及外部势的条件下，基态电子密度与基态波函数之间存在泛函依赖关系。也就是说，原则上可以由基态密度确定基态波函数。然而，这种存在性关系本身并没有提供从电子密度直接计算多体基态波函数的具体方法。KS 方程解决的是基态密度的求解问题，而不是多体基态波函数的直接构造问题。

*那么下一步就是要寻找从 KS 轨道复原基态波函数的方法。*