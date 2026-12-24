---
title_en: "Hartree-Fock Approximation"
title_zh: "Hatree-Fock 近似"
summary_en: "Notes on the Hartree-Fock approximation and its variational formulation."
summary_zh: "从多电子哈密顿量出发，讨论 Slater 行列式变分假设、Hartree-Fock 方程的推导及 HF 轨道的物理含义。"
category_en: "Computational Physics"
category_zh: "计算物理"
draft: false
---

# Hatree-Fock 近似

对于晶格中单粒子问题，其哈密顿可以表示

$$
H = \frac{p^2}{2m} + V(\boldsymbol{r})
$$

设其本征问题的解为

$$
\braket{\boldsymbol{r}|H|n} = E_n\braket{\boldsymbol{r}|n}.
$$

注意到，Bloch定理，当$V(\boldsymbol{r}+\boldsymbol{R}) = V(\boldsymbol{r})$时，哈密顿跟晶格平移算符$T$对易。此时，两者具有共同本征态，满足

$$
[H,T]=0, \quad TH\ket{n} = HT\ket{n} = tH\ket{n}
$$

通常我们按照平移群的不可约表示来标记本征空间，即选择倒格矢量作为平移算符本征空间的标记，此时，我们的共同本征矢量可以写作：

$$
\ket{n,k}, \quad H\ket{n,k} = E_n\ket{n,k}, \quad T\ket{n,k} = e^{ik}\ket{n,k}.
$$

全体$\{\ket{n,k}\}$构成完备空间$\mathcal{H}$。

对于周期势场下多电子问题，其哈密顿在（1）的基础上，进一步要考虑电子-电子相互作用项，

$$
H = \sum_i \left[\frac{p_i^2}{2m} + \sum_l\frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}\right]
+ \frac{1}{2}\sum_i\sum_{j\ne i}\frac{e^2}{|\boldsymbol{r}_i-\boldsymbol{r}_j|}
$$

事实上，真实晶体材料体系，我们还要考虑离子动力学和离子-离子相互作用势能：

$$
\begin{aligned}
H_{\text{metral}} =
&\sum_i \left[\frac{p_i^2}{2m}
+ \sum_l\frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}\right]\\
&+ \frac{1}{2}\sum_i\sum_{j\ne i}
\frac{e^2}{|\boldsymbol{r}_i-\boldsymbol{r}_j|}\\
&+ \left[
\frac{1}{2}\sum_{l\ne l'}\frac{Z^2e^2}{|\boldsymbol{R}_l-\boldsymbol{R}_{l'}|}
+ \sum_l \frac{p_l^2}{2M}
\right]
\end{aligned}
$$

但是，考虑到$M\gg m$，这将导致电子的弛豫时间远远小于离子的弛豫时间，这使得$\left[\frac{1}{2}\sum_{l\ne l'} \frac{Z^2e^2}{|\boldsymbol{R}_l-\boldsymbol{R}_{l'}|} + \sum_l \frac{p_l^2}{2M} \right]$在电子自由度下，近似是个常数。因此，对电子问题，可以忽略掉离子动力学问题。这就是Born-Oppenheimer近似。

针对上述Born-Oppenheimer近似下的哈密顿

$$
\begin{aligned}
H ={}& \sum_i \left[\frac{p_i^2}{2m}
+ \sum_l\frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}\right]\\
&+ \frac{1}{2}\sum_i\sum_{j\ne i}
\frac{e^2}{|\boldsymbol{r}_i-\boldsymbol{r}_j|}
= H_\text{int} + H_\text{ext}
\end{aligned}
$$

其中，
$H_\text{int}=\sum_i \left[\frac{p_i^2}{2m} + \sum_l\frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}\right]$ 代表电子系统本征动力学。两体算符的引入使得本征问题

$$
h(\boldsymbol{r})\psi_{n,k}(\boldsymbol{r}) = E_{n,k}\psi_{n,k}(\boldsymbol{r})
$$

更加困难（尽管即便对于单体问题，求解本征问题也并不简单）。

对于单电子问题以及无相互作用多电子问题，其多体基态可以通过单电子波函数通过Slater行列式组装得到, 假设无相互作用多电子中一个局域单电子问题的本征问题的解为$h(\boldsymbol{r}_i) \phi_{n,k}(\boldsymbol{r}_i) = E_{n,k}\phi_{n,k}(\boldsymbol{r}_i)$，我们将费米面一下的占据态的任意一种顺序直积用一个抽象符号$\mathcal{O}$代替，假设一共$N$个无相互作用电子。那么$\mathcal{O}:=\phi_{n_1,k_1}(\boldsymbol{r}_1)\otimes\cdots\otimes \phi_{n_N,k_N}(\boldsymbol{r}_N)$。那么其对应的多体问题基态可以写作

$$
\Psi(\boldsymbol{r}_1,...,\boldsymbol{r}_N)_{\mathcal{O}}
=\frac{1}{\sqrt{N!}} \sum_{\mathcal{P}\in \mathcal{S}_N}
\text{sgn}(\mathcal{P})\mathcal{P}\ket{\mathcal{O}}
$$

其中，$\mathcal{S}_N$为$N$元置换群。

在考虑电子相互作用后，我们依旧期待着这样一种优雅直观的理论。Hatree-Fock提出了他们的方案。如果我们只局限于关联电子系统的基态问题，**那么我假设关联电子系统的基态波函数依旧可以表示为上述形式（这是个很强的假设）。** 此时，基态能量应当为

$$
E_{GS} = \braket{H} = \braket{\Psi_{\mathcal{O}}|H|\Psi_{\mathcal{O}}}
$$

$$
\begin{aligned}
\braket{\Psi_{\mathcal{O}}|H|\Psi_{\mathcal{O}}}
&= \frac{1}{\sqrt{N!}} \sum_{\mathcal{P'}\in \mathcal{S}_N}
\text{sgn}(\mathcal{P'})
\bra{\mathcal{P'}\mathcal{O}} H
\frac{1}{\sqrt{N!}} \sum_{\mathcal{P}\in \mathcal{S}_N}
\text{sgn}(\mathcal{P})\mathcal{P}\ket{\mathcal{O}}\\
&= \frac{1}{N!}\sum_{\mathcal{P}\in \mathcal{S}_N}
\sum_{\mathcal{P'}\in \mathcal{S}_N}
\text{sgn}(\mathcal{P}')\text{sgn}(\mathcal{P})
\braket{\mathcal{O}|\mathcal{P'}^\dagger H \mathcal{P}|\mathcal{O}}
\end{aligned}
$$

对于矩阵元，

$$
\begin{aligned}
\braket{\mathcal{P'}^\dagger H \mathcal{P}}
&= \braket{\mathcal{P'}^\dagger
\left\{
\sum_i \left[\frac{p_i^2}{2m}
+ \sum_l\frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}\right]
+ \frac{1}{2}\sum_i\sum_{j\ne i}
\frac{e^2}{|\boldsymbol{r}_i-\boldsymbol{r}_j|}
\right\}\mathcal{P}}\\
&= \sum_i \left[
\braket{\mathcal{P'}^\dagger\frac{p_i^2}{2m}\mathcal{P}}
+ \sum_l\braket{\mathcal{P'}^\dagger
\frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}\mathcal{P}}
\right]\\
&\quad + \frac{1}{2}\sum_i\sum_{j\ne i}
\braket{\mathcal{P'}^\dagger
\frac{e^2}{|\boldsymbol{r}_i-\boldsymbol{r}_j|}\mathcal{P}}
\end{aligned}
$$

注意到对任意单体算符$S$，$[S,\mathcal{P}] = 0$； 对含有固定晶格背景的单体算符$D_l$, $[D_l,\mathcal{P}] = 0$，于是我们有

$$
\begin{aligned}
\braket{\mathcal{P'}^\dagger H \mathcal{P}}
&= \sum_i \left[
\braket{\frac{p_i^2}{2m}}\delta_{\mathcal{P},\mathcal{P'}}
+ \sum_l\braket{\frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}}
\delta_{\mathcal{P},\mathcal{P'}}
\right]\\
&\quad + \frac{1}{2}\sum_i\sum_{j\ne i}
\braket{\mathcal{P'}^\dagger
\frac{e^2}{|\boldsymbol{r}_i-\boldsymbol{r}_j|}\mathcal{P}}
\end{aligned}
$$

对于电子电子两体算符项，

$$
\braket{\mathcal{P'}^\dagger
\frac{e^2}{|\boldsymbol{r}_i-\boldsymbol{r}_j|}\mathcal{P}}
$$

当$\mathcal{P}=\mathcal{P'}$时，该矩阵元自然不为零。但是，当$\mathcal{P}$和$\mathcal{P'}$在第$i$和第$j$个电子上的置换不同，而在其他电子上的置换完全相同时，该矩阵元亦可能不为零。具体而言，两者可以分别分解为$\mathcal{P}=\bigotimes_{n,m}(n,m)$和$\mathcal{P'}=\left[\bigotimes_{n\ne i,m\ne j}(n,m)\right](j,i)$，其中$\bigotimes_{n\ne i,m\ne j}(n,m)$表示两者在其他电子上的共同置换，$(j,i)$表示对第$i$和第$j$个电子进行对换。由于两者仅相差一次对换，因此$\operatorname{sgn}(\mathcal{P})\operatorname{sgn}(\mathcal{P'})=-1$。此时，上述矩阵元可以表示为下述积分：

$$
\begin{aligned}
\braket{\mathcal{P'}^\dagger
\frac{e^2}{|\boldsymbol{r}_i-\boldsymbol{r}_j|}\mathcal{P}}
&= \iint d^3r_i d^3r_j
\frac{e^2|\phi_{n_i,k_i}(\boldsymbol{r}_i)|^2
|\phi_{n_j,k_j}(\boldsymbol{r}_j)|^2}
{|\boldsymbol{r}_j-\boldsymbol{r}_i|}\\
&\quad - \iint d^3r_i d^3r_j
\frac{e^2 \phi_{n_i,k_i}^*(\boldsymbol{r}_j)
\phi_{n_j,k_j}^*(\boldsymbol{r}_i)
\phi_{n_i,k_i}(\boldsymbol{r}_i)
\phi_{n_j,k_j}(\boldsymbol{r}_j)}
{|\boldsymbol{r}_j-\boldsymbol{r}_i|}
\end{aligned}
$$

综上，我们的基态能量可以表示为：

$$
\begin{aligned}
E_{GS}
&= \sum_i \int d^3r_i \,
\phi_{n_i,k_i}^*(\boldsymbol{r}_i)
\left[
-\frac{\hbar^2}{2m}\nabla_i^2
+ \sum_l \frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}
\right]
\phi_{n_i,k_i}(\boldsymbol{r}_i)
\\
&\quad + \frac{1}{2}\sum_{i\ne j}
\iint d^3r_i d^3r_j \,
\frac{e^2|\phi_{n_i,k_i}(\boldsymbol{r}_i)|^2
|\phi_{n_j,k_j}(\boldsymbol{r}_j)|^2}
{|\boldsymbol{r}_i-\boldsymbol{r}_j|}
\\
&\quad - \frac{1}{2}\sum_{i\ne j}
\iint d^3r_i d^3r_j \,
\frac{e^2
\phi_{n_i,k_i}^*(\boldsymbol{r}_j)
\phi_{n_j,k_j}^*(\boldsymbol{r}_i)
\phi_{n_i,k_i}(\boldsymbol{r}_i)
\phi_{n_j,k_j}(\boldsymbol{r}_j)}
{|\boldsymbol{r}_i-\boldsymbol{r}_j|}
\end{aligned}
$$

Hatree-Fock主要面向求解基态问题。那么，根据量子力学变分原理，
如果将$\phi_{n_i,k_i}$视为变分对象，我们希望通过改变单粒子轨道，
寻找使多体能量期望值达到最小的Slater行列式。对于任意一组满足
正交归一条件的单粒子轨道，我们都有

$$
E_{\text{GS}}(\{\phi_{n_i,k_i}\}) \geq E_0,
$$

其中$E_0$表示真实多体哈密顿量的精确基态能量。
当变分得到的Slater行列式能够严格表征真实基态时，
上述不等式取等号。

对上述能量泛函变分并应用基态条件，

$$
\begin{aligned}
\frac{\delta E_{GS}[\phi_{n_i,k_i}]}{\delta \phi_{n_i,k_i}(\boldsymbol{r})}
&=  \int d^3r_i \,
\phi_{n_i,k_i}^*(\boldsymbol{r}_i)
\left[
-\frac{\hbar^2}{2m}\nabla_i^2
+ \sum_l \frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}
\right]
\\
&\quad +\sum_{j\ne i}
\iint d^3r_i d^3r_j \,
\frac{e^2\phi^*_{n_i,k_i}(\boldsymbol{r}_i)
\phi_{n_j,k_j}(\boldsymbol{r}_j)|^2}
{|\boldsymbol{r}_i-\boldsymbol{r}_j|}
\\
&\quad - \sum_{i\ne j}
\iint d^3r_i d^3r_j \,
\frac{e^2
\phi_{n_i,k_i}^*(\boldsymbol{r}_j)
\phi_{n_j,k_j}^*(\boldsymbol{r}_i)
\phi_{n_j,k_j}(\boldsymbol{r}_j)}
{|\boldsymbol{r}_i-\boldsymbol{r}_j|}\\
&= \int d^3 r_i \left[\phi_{n_i,k_i}^*(\boldsymbol{r}_i)
\left(
-\frac{\hbar^2}{2m}\nabla_i^2
+ \sum_l \frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|} + \sum_{j\ne i}
\int  d^3r_j \frac{e^2
|\phi_{n_j,k_j}(\boldsymbol{r}_j)|^2}
{|\boldsymbol{r}_i-\boldsymbol{r}_j|}
\right)
\right]\\
&- \int d^3r_i \phi^*_{n_i,k_i}(\boldsymbol{r}_i)\left(\sum_{j\ne i}
\int  d^3r_j \,
\frac{e^2
\phi_{n_i,k_i}^*(\boldsymbol{r}_j)
\phi_{n_j,k_j}^*(\boldsymbol{r}_i)
\phi_{n_j,k_j}(\boldsymbol{r}_i)
\phi_{n_i,k_i}(\boldsymbol{r}_i)}
{|\boldsymbol{r}_i-\boldsymbol{r}_j||\phi_{n_i,k_i}(\boldsymbol{r}_i)|^2}\right)
\end{aligned}
$$

我们得到变分方程：

$$
\begin{aligned}
&\int d^3 r_i\,\phi_{n_i,k_i}^*(\boldsymbol{r}_i)
\Bigg[
\left(
-\frac{\hbar^2}{2m}\nabla_i^2
+ \sum_l \frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}
+ \sum_{j\ne i}\int d^3r_j\,
\frac{e^2|\phi_{n_j,k_j}(\boldsymbol{r}_j)|^2}
{|\boldsymbol{r}_i-\boldsymbol{r}_j|}
\right)\\
&\qquad\qquad
-\sum_{j\ne i}\int d^3r_j\,
\frac{
e^2\phi_{n_i,k_i}^*(\boldsymbol{r}_j)
\phi_{n_j,k_j}^*(\boldsymbol{r}_i)
\phi_{n_j,k_j}(\boldsymbol{r}_i)
\phi_{n_i,k_i}(\boldsymbol{r}_i)
}{
|\boldsymbol{r}_i-\boldsymbol{r}_j|\,|\phi_{n_i,k_i}(\boldsymbol{r}_i)|^2
}
\Bigg] = 0
\end{aligned}
$$

同时 考虑正交约束，引入拉格朗日乘子$\epsilon_{ij} = \delta_{ij}\epsilon_{n_i,k_i}$,

$$
\begin{aligned}
&\int d^3 r_i\,\phi_{n_i,k_i}^*(\boldsymbol{r}_i)
\Bigg[
-\frac{\hbar^2}{2m}\nabla_i^2
+ \sum_l \frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}
+ \sum_{j\ne i}\int d^3r_j\,
\frac{e^2|\phi_{n_j,k_j}(\boldsymbol{r}_j)|^2}
{|\boldsymbol{r}_i-\boldsymbol{r}_j|}
\\
&\qquad
-\sum_{j\ne i}\int d^3r_j\,
\frac{
e^2\phi_{n_i,k_i}^*(\boldsymbol{r}_j)
\phi_{n_j,k_j}^*(\boldsymbol{r}_i)
\phi_{n_j,k_j}(\boldsymbol{r}_i)
\phi_{n_i,k_i}(\boldsymbol{r}_i)
}{
|\boldsymbol{r}_i-\boldsymbol{r}_j|\,|\phi_{n_i,k_i}(\boldsymbol{r}_i)|^2
}
\Bigg]
\\
&\qquad
-\sum_j\epsilon_{ij}
\int d^3r_i\,
\phi_{n_i,k_i}^*(\boldsymbol r_i)
\phi_{n_j,k_j}(\boldsymbol r_i)
=0.
\end{aligned}
$$

最终整体取复共轭，得到HF方程：

$$
\begin{aligned}
&\Bigg[
-\frac{\hbar^2}{2m}\nabla_i^2
+ \sum_l \frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}
+ \sum_{j\ne i}\int d^3r_j\,
\frac{e^2\rho_{n_j,k_j}(\boldsymbol r_j)}
{|\boldsymbol{r}_i-\boldsymbol{r}_j|}
\\
&\qquad
-\sum_{j\ne i}\int d^3r_j\,
\frac{
e^2\phi_{n_i,k_i}^*(\boldsymbol{r}_j)
\phi_{n_j,k_j}^*(\boldsymbol{r}_i)
\phi_{n_j,k_j}(\boldsymbol{r}_i)
}{
|\boldsymbol{r}_i-\boldsymbol{r}_j|\rho_{n_i,k_i}(\boldsymbol r_i)
}
\Bigg]\phi_{n_i,k_i}(\boldsymbol r_i)
\\
&=\epsilon_{n_i,k_i}\phi_{n_j,k_j}(\boldsymbol r_i).
\end{aligned}
$$

如果定义

$$
\sum_{j\ne i} \frac{
\phi_{n_i,k_i}^*(\boldsymbol{r}_j)
\phi_{n_j,k_j}^*(\boldsymbol{r}_i)
\phi_{n_j,k_j}(\boldsymbol{r}_i)
}{\rho_{n_i,k_i}(\boldsymbol r_i)} = \rho_{n_i,k_i}(\boldsymbol{r}_i,\boldsymbol{r}_j)
$$

$$
\sum_{j\ne i} \rho_{n_j,k_j}(\boldsymbol{r}_i) = \rho(\boldsymbol{r}_i)
$$

则HF方程化简为：

$$
\left[-\frac{\hbar^2}{2m}\nabla_i^2
+ \sum_l \frac{Ze^2}{|\boldsymbol{r}_i-\boldsymbol{R}_l|}
+ \int d^3r_j\,
\frac{e^2\left(\rho(\boldsymbol r_j)-\rho_{n_i,k_i}(\boldsymbol{r}_i,\boldsymbol{r}_j)\right)}
{|\boldsymbol{r}_i-\boldsymbol{r}_j|}\right]\phi_{n_i,k_i}(\boldsymbol{r}_i) = \epsilon_{n_i,k_i}\phi_{n_i,k_i}(\boldsymbol{r}_i)
$$

这就是 Hartree-Fock（HF）方程。不难发现，我们从完整的关联电子体系出发，通过限制变分空间为 Slater 行列式所构成的态空间，最终导出了一个具有单粒子形式的薛定谔方程。这里需要强调以下几点：

1. **变分近似的基本前提。** 我们假设基态多体波函数可以由一组单粒子轨道构造为 Slater 行列式。通过这一变分约束，原本包含电子间相互作用的多体问题，被转化为一组相互耦合的单粒子方程，并通过自洽求解确定相应的单粒子轨道。需要注意的是，这一过程并不意味着真实的多体体系被严格分解为彼此独立的单粒子体系，而是在受限的变分空间中，以辅助单粒子自由度近似描述原本的多体问题。

2. **HF 轨道的数学属性。** 尽管 HF 方程具有单粒子薛定谔方程的形式，但其本征态 $\phi_{n_i,k_i}(\boldsymbol r_i)$ 并不因此就具有真实单粒子波函数的物理意义。从数学上看，HF 轨道与真实单粒子问题的本征态 $\varphi_{n_i,k_i}(\boldsymbol r_i)$ 均属于同一个单体希尔伯特空间：

   $$
   \phi_{n_i,k_i},\quad
   \varphi_{n_i,k_i}\in\mathcal H^1.
   $$

   设 $\{\varphi_{n,k}\}$ 是 $\mathcal H^1$ 中的一组完备正交基，则任意 HF 轨道均可以在该基底下作展开：

   $$
   \phi_{n_i,k_i}(\boldsymbol r)
   =\sum_{n,k}C_{n,k}^{(i)}
   \varphi_{n,k}(\boldsymbol r),
   $$

   其中展开系数满足

   $$
   C_{n,k}^{(i)}
   =\langle\varphi_{n,k}|\phi_{n_i,k_i}\rangle,
   \qquad
   \sum_{n,k}|C_{n,k}^{(i)}|^2=1.
   $$

   因此，HF 轨道可以严格地表示为一组真实单粒子本征态的线性叠加。相应地，展开系数 $|C_{n,k}^{(i)}|^2$ 刻画了 HF 轨道在真实单粒子本征态基底下的权重分布。从这个意义上，可以将 HF 轨道形象地理解为相对于真实单粒子本征态具有一定“展宽”的辅助一元物理自由度。[^1]

3. **HF 轨道与真实单粒子态的物理区别**。 对于无相互作用体系，$\varphi_{n_i,k_i}(\boldsymbol r_i)$ 描述真实电子的单粒子态；而对于相互作用体系，$\phi_{n_i,k_i}(\boldsymbol r_i)$ 是在 Slater 行列式变分框架下引入的辅助单粒子轨道，其主要作用是构造多体近似波函数，并不直接等同于真实电子的单粒子波函数。需要强调的是，单个 Slater 行列式虽然能够体现费米子反对称性、交换作用以及平均场效应，但无法完整描述不同轨道占据构型之间的量子叠加，因而不能完整刻画一般的多体关联。不过，在适当的绝热连接过程中，当电子间相互作用连续关闭时，HF 轨道可以趋近于无相互作用体系的真实单粒子轨道，此时两者的物理意义也随之趋于一致。

[^1]: 真实单粒子波函数同样属于一元物理自由度，但具有明确的单粒子物理意义；而此处的 HF 轨道则是在多体变分框架下引入的辅助自由度。类似地，后续 KS 方程所产生的能带与本征态，也属于这一类辅助自由度。从物理图像上，可以将它们理解为多体物理在单粒子语言下的一种表达，即尝试通过单体自由度刻画多体波函数所包含的物理信息。从数学角度看，这种思想与偏微分方程中通过选择适当的辅助函数空间及其基底，对目标方程的解进行展开和表征的做法具有一定相似性：借助一组相对简单的数学对象，表达和刻画目标问题的解结构。