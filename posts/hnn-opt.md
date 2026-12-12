---
title: "Hopfield Neural Networks for Combinatorial Optimization"
date: '2023-06-05'
---

# Hopfield Neural Networks

### Overview
* A class of artificial neural network that falls under the category of Recurrent Neural Networks
* Well suited for pattern recognition, certain kinds of optimization, and associative memory applications
* Can be operated with discrete or continuous variables as inputs
* In the context of this work, we focus on an HNN architecture with binary neurons operating on values $\{-1, 1\}$

### Network Parameters & Dynamics
Given a fully connected network of $N$ neurons,<br>
$\text{x}$ : An $N$-dimensional input vector (input signal to the $N$ neurons)<br>
$\text{y}$ : An $N$-dimensional output vector (output signal from the $N$ neurons)<br>
$\text{W}$ : An $N \times N$ weight matrix (synaptic connection strengths between neurons)<br>
$\text{b}$ : An $N$-dimensional bias vector (threshold for activation of neurons)<br>

The state of a neuron at any stage is given by:
$$
\text{y}=\text{sign}(\text{W}^{T}\text{x}+\text{b})
$$

We use a slightly modified signum function:
$$
\text{sign}(f(\text{z}^{(t)}))=
\begin{cases}
  1 & \text{if } f(\text{z}^{(t-1)})>0 \\
  -1 & \text{if } f(\text{z}^{(t-1)})<0 \\
  \text{z}^{(t-1)} & \text{if } f(\text{z}^{(t-1)})=0
\end{cases}
$$

where $f(\text{z})$ must be a linear transformation of $\text{z}$, and $\text{z}^{(t)}$ denotes the state of the neuron at time $t$.

### Energy of the Network

Energy of an HNN is given by:
$$
\begin{align*}
E &= -\frac{1}{2} \left( \text{x}^{T}\text{W}\text{x}+\text{b}^{T}\text{x} \right) \\
  &= -\frac{1}{2}\left(\sum_{i=1}^{N}\sum_{j=1}^{N}w_{ij}x_{i}x_{j}+\sum_{i=1}^{N}b_{i}x_{i}\right)
\end{align*}
$$

For a **learning type problem** like pattern recognition:
* We are given the training data in form of multiple sets of input vectors $\text{x}$ and output vectors $\text{y}$.
* The goal is to come up with a good model $(\text{W}, \text{b})$ such that the predictions made with this model match closely with those of real prediction data.

For an **optimization type problem** (in graphs):
* $\text{W}$ and $\text{b}$ can be obtained by translating the objective (+constraints) of the problem at hand into the energy function of the network defined above.
* Given the edge weights and nodes $(\text{W}, \text{b})$, the goal is to find the optimal solution i.e. an input vector $\text{x}$ for which the HNN energy $E(\text{x})$ is globally minimized.

> [!NOTE]
> Realizing the dual nature between the above two problem types, can we say anything about the computational complexity of the former if we know the complexity of the latter?

### Natural Energy Minimization in HNN

Consider an update made to the $i^{th}$ neuron.
$$
y_{i}=\text{sign} \left( \left( \sum_{j=1}^{n}w_{ij}x_{j} \right) + b_{i} \right)
$$

The energy change in the network due to the above single change is:
$$
\begin{align*}
\Delta E &= E^{f}-E^{i}=E_{i}^{f}-E_{i}^{i} \\
         &=-\frac{1}{2} \left[ \sum_{j=1}^{N}w_{ij}(y_{i}-x_{i})x_{j}+b_{i}(y_{i}-x_{i}) \right] \\
         &=-\frac{1}{2}(y_{i}-x_{i}) \left[ \sum_{j=1}^{N}w_{ij}x_{j}+b_{i} \right]
\end{align*}
$$

This is true under the important assumption that $w_{ii}=0\ \forall\ i\in\{1,...,N\}$.

Note that the sign of $\sum_{j=1}^{N}w_{ij}x_{j}+b_{i}$ is exactly the output at the $i^{th}$ neuron, $y_{i}$.

Now,
$$
\sum_{j=1}^{N}w_{ij}x_{j}+b_{i}>0 \quad\Rightarrow\quad y_{i}=1 \quad\Rightarrow\quad y_{i}\ge x_{i} \quad\Rightarrow\quad \Delta E\le0
$$
Similarly,
$$
\sum_{j=1}^{N}w_{ij}x_{j}+b_{i}<0 \quad\Rightarrow\quad y_{i}=-1 \quad\Rightarrow\quad y_{i}\le x_{i} \quad\Rightarrow\quad \Delta E\le0
$$
and
$$
\sum_{j=1}^{N}w_{ij}x_{j}+b_{i}=0 \quad\Rightarrow\quad y_{i}=x_{i} \quad\Rightarrow\quad \Delta E=0
$$

Thus, we always have $\Delta E\le0$

**A few things to note:**
* We assumed zero diagonal weights for $\text{W}$. If we relax this assumption, there will be an upper limit to the magnitude of $w_{ii}$, i.e., $|w_{ii}|<k~\text{max}_{i\ne j}(|w_{ij}|)$.
* We update only one neuron at a time. This is called the **synchronous** approach. For the **asynchronous** case, multiple neurons can be updated in a batch of say $k$ selected neurons ($k$ can be equal to $N$). Depending on the weight matrix $\text{W}$, this, this may or may not converge to the expected solution.
* Any QUBO problem can be mapped to a unique HNN.
* The network is updated for a series of $n_{s}$ steps to allow the energy to go down such that the corresponding final output vector $\text{y}$ can be obtained.
* The whole update procedure is run for $n_{e}$ epochs, and every epoch starts with a randomly initialized input vector $\text{x}$.
* Although the epoch for which the final energy is minimum is considered as the result. Most update paths may not converge to this solution, in which case, the energy that most epochs converge to can be considered a local minima.

---
# Annealing Techniques

### Overview
Annealing techniques are ways to modify the problem landscape, that the neural network maps to, by introducing external parameters (like temperature, annealing time, etc.), in real time as the network searches for a solution.

Depending on the starting conditions and how the network evolves by gradually varying these external parameters, such techniques can increase the probabilities of reaching to a solution thus helping the network arrive at a solution faster than employing it naively to solve the problem.

### Stochastic Simulated Annealing

Consider the following update mechanism for the $i^{th}$ neuron:
$$
y_{i}=
\begin{cases}
  1 & \text{with probability } \quad p_{i}^{T}\left(\sum_{j}w_{ij}x_{j}+b_{i}\right) \\
  -1 & \text{with probability } \quad 1-p_{i}^{T}\left(\sum_{j}w_{ij}x_{j}+b_{i}\right)
\end{cases}
$$
where $p_{i}^{T}$ is the probability distribution which in this case is taken to be a signum function from $0$ to $1$, centered at $\frac{1}{2}$. For a given input $x_{i}$, the closer $p_{i}$ is to $1$, the higher the chances of getting an output $1$. On the other hand, the closer it is to $0$, the higher the chances of the state of the neuron being updated to $-1$. $T$ in superscript denotes the dependence on **temperature**.
$$
p_{i}^{T}(z)=\frac{1}{1+\text{exp}(-z/T)}
$$

### Weight Annealing

In combinatorial optimization, to maximize/minimize an objective function, it is common to only vary the binary variables by trial and error following some annealing technique. Although the weight matrix (and bias) is fixed for a problem, we don't necessarily have to start with those values. In weight annealing, we start with an easy problem, say a constant weight matrix (and bias), and gradually move towards that of our required problem.

In the initial stages, the HNN would automatically converge to the lowest energy solution for the modified (easier) problem, since there won't be any possibility of getting stuck in a local minima. Weight annealing relies on the idea that if the lowest energy solution for the previous iterations has been achieved, it is highly likely that the network will stay in the lowest energy for the current problem as well, as long as the weights in the network are changed gradually.

We often have a parameter called **annealing time ($\tau$)**, that controls how slow the whole process of changing the weights from constant values to the required values is done. This idea of gradual change in the network weights might be inspired by quantum annealing.


Some weight annealing approaches:

* **Exponential Annealing**
$$
\begin{array}{l c r r}
d_{\alpha}(i,j) = d\cdot(1-\exp(-1/\alpha)) &\qquad &\alpha : \infty \rightarrow 0 & \\
\end{array}
$$
* **Linear (Semi-exponential) Annealing**
$$
\begin{array}{l c r r}
d_{\alpha} = d\cdot \alpha &\qquad &\alpha : 0 \rightarrow 1 & \\
\end{array}
$$
* **Exponential Smoothing [^1]**
$$
\begin{array}{l c r r}
d_{\alpha}(i,j) =
  \begin{cases}
    \overline{d} + \frac{\alpha}{\exp\left(\frac{\alpha}{d(i,j)-\overline{d}}\right) - 1} & \text{if } d(i,j) \ge \overline{d} \\
    \overline{d} - \frac{\alpha}{\exp\left(\frac{\alpha}{\overline{d}-d(i,j)}\right) - 1} & \text{if } d(i,j) < \overline{d}
  \end{cases} &\qquad &\alpha : \infty \rightarrow 0 & \\
\end{array}
$$
$\qquad$where $d_{\alpha \rightarrow 0}(i,j) = d(i,j)$ and $d_{\alpha \rightarrow \infty}(i,j) = \overline{d}$.
<!-- $$
\begin{align*}
\alpha \rightarrow 0      &\quad \Rightarrow \quad d_{\alpha}(i,j) \rightarrow d(i,j) \\
\alpha \rightarrow \infty &\quad \Rightarrow \quad d_{\alpha}(i,j) \rightarrow \overline{d}
\end{align*}
$$ -->
* **Power Smoothing [^1]**
$$
\begin{array}{l c r r}
d_{\alpha}(i,j) =
  \begin{cases}
    (d-\overline{d})^{\alpha}  & \text{if } d(i,j) \ge \overline{d} \\
    -(d-\overline{d})^{\alpha} & \text{if } d(i,j)  <  \overline{d}
  \end{cases} &\qquad &\alpha : 0 \rightarrow 1 & \\
\end{array}
$$

$d$ here denotes the overall augmented weight matrix $\left[\text{W|b}\right]$ of the network.

### Quantum Annealing or Quantum Adiabatic Optimization [^2]

Suppose we have a **Quantum Hamiltonian** $H_{P}$ whose ground state encodes the solution to a problem of interest, and another Hamiltonian $H_{0}$, whose ground state is "easy" (both to find and to prepare in an experimental setup). Then, if we prepare a quantum system to be in the ground state of $H_{0}$, and then adiabatically change the Hamiltonian for a time $\tau$ according to
$$
H(t)=(1-\frac{t}{\tau})H_{0}+\frac{t}{\tau}H_{P}
$$
if $\tau$ is large enough, and $H_{0}$ and $H_{P}$ do not commute, the quantum system will remain in the ground state for all times, by the adiabatic theorem of quantum mechanics. At time $\tau$, measuring the quantum state will return a solution to our problem.

### Hybrid Approach

A combined approach involving simultaneous weight as well as stochastic annealing was employed in this work.

---
# HNNs at Criticality

Critical conditions are often attributed to certain systems that fit into the Ising model. Near such a state, a small change in an environmental variable, say, the temperature, leads to a sharp change in a macroscopic property of the system, such as its phase, or magnetic susceptibility. In simple terms, the critical point can be thought of as a transition point between the ordered and disordered states of a system.

It has been hypothesized that even complex systems like the human brain may exhibit signs of this principle.[^5] Recordings of resting human brains show patterns consistent with **quasicriticality**, where activity varies within a region near the critical point.[^6]

We extend this idea to a network. **Criticality** in a network corresponds to a state where a small change in the control parameter makes a drastic change in the order parameter of the network. It was interesting to see the behaviour of the network when it operated near its critical state, in this case to find solutions to graph problems.

---
# Problem Solving

Through an implementation of a Hopfield Neural Network, the goal is to solve certain **NP-Hard/NP-Complete problems** in combinatorial optimization such as Maximum Cut, Maximum Clique, Minimum Vertex Cover, Maximum Independent Set. The energy functions for each of the problems below are to be minimized.

* **Max-Weighted-Cut**
$$
\text{min}\left[ \frac{1}{4}\left( 1^T\text{W}1-\text{x}^T\text{W}\text{x} \right) \right]
$$
* **Max-Weighted-Clique**
$$
\text{min}\left[ \frac{1}{8}\left( (\text{x}+1)^T(\text{W}1-\text{b}) - (\text{x}+1)^T\text{W}(\text{x}+1) \right) \right]
$$
* **Min-Weighted-Vertex-Cover**
$$
\text{min}\left[ -\frac{1}{8}\left( (\text{x}+1)^T(\text{W}1+\text{b}) + (\text{x}-1)^T\text{W}(\text{x}-1) \right) \right]
$$
* **Max-Weighted-Independent-Set**
$$
\text{min}\left[ \frac{1}{8}\left( (\text{x}+1)^T(\text{W}1-\text{b}) - (\text{x}+1)^T\text{W}(\text{x}+1) \right) \right]
$$

## Results

<style>
  article figcaption {
    font-size: smaller;
    text-align: center;
  }
</style>

The HNN simulations compared seven baseline and annealing methods with criticality-guided variants on 12 Max-Cut instances with 50–2,000 vertices. Six instances have proven optimal cuts and six use best-known cuts. The critical temperature window was chosen on six calibration instances and evaluated on six held-out instances.

### The specific-heat peak

Multiple mathematical models of criticality (correlation length, avalanche size, etc.) were attempted before settling on the following one, which most consistently gave the closest temperature range that mattered for Max-Cut. The peak of the specific heat of the network, defined as

$$
C = \frac{\mathrm{Var}_T(\mathrm{cut})}{T^2},
$$

allows us to numerically find the critical temperature $T_c$, which in turn helps us set an ideal annealing schedule for the network.

For the stochastic update rule above with $W=-A$ and $b=0$, the equilibrium probability of a spin state is proportional to $\exp(\mathrm{cut}(x)/T)$. Writing $\kappa_2$ and $\kappa_3$ for the variance and third cumulant of the cut under this distribution gives $C(T)=\kappa_2/T^2$. At the specific-heat peak, $\kappa_3=-2T_c\kappa_2$, or equivalently, $\mathrm{skewness}(\mathrm{cut})\sqrt{C}=-2$.

<figure style="margin: 1.5rem 0">
  <a href="/images/hnn-opt/fig7_criticality_math.png"><img src="/images/hnn-opt/fig7_criticality_math.png" alt="Exact enumeration checks the specific-heat peak condition, and measured critical temperatures are compared with Bethe estimates" width="2214" height="980" loading="lazy" style="width: 100%; height: auto" /></a>
  <figcaption>Figure 1. The cumulant condition at the specific-heat peak and the accuracy of the Bethe approximation across all 12 instances.</figcaption>
</figure>

### Time to reach the reference cut

In the following simulations, the time to solution is given by the estimated sweep budget required to reach the reference cut at least once with 99% probability under independent restarts. A sweep updates every neuron once in random order. The estimate uses the best tested restart length for each method and instance and includes a one-time 400-sweep temperature calibration for the critical methods.

<figure style="margin: 1.5rem 0">
  <a href="/images/hnn-opt/fig1_time_to_optimum.png"><img src="/images/hnn-opt/fig1_time_to_optimum.png" alt="Probability of reaching the reference cut versus sweep budget for seven original methods and critical SA, across all 12 instances" width="2386" height="1614" loading="lazy" style="width: 100%; height: auto" /></a>
  <figcaption>Figure 2. Reference-cut hit probability as the sweep budget increases.</figcaption>
</figure>

Critical simulated annealing (SA) reached the reference on all 12 instances. The original SA reached it on 11. Across the 11 instances where both methods reached the reference, critical SA had a **4.6× geometric-mean speedup**. It was slower on `78/570` and `101/5006`, where the original SA had estimated sweep budgets of 401 and 292, respectively. On the held-out `800/4667` instance, only criticality-guided annealing schedules reached the reference cut within the tested runs.

<div id="hnn-opt-benchmark" style="width: 100%; overflow-x: auto">

| Instance | Reference cut | SA (sweeps) | Critical SA (sweeps) | SA / Critical SA |
|:---|---:|---:|---:|---:|
| `50/156` | 1,762 | 6,600 | 1,500 | 4.5× |
| `78/570` | 324 | 401 | 597 | 0.7× |
| `90/1586`\* | 4,923 | 22,000 | 2,600 | 8.5× |
| `100/242` | 197 | 20,000 | 2,400 | 8.3× |
| `101/5006` | 4,322 | 292 | 674 | 0.4× |
| `150/544`\* | 416 | 29,000 | 4,800 | 6.1× |
| `268/923` | 671 (best known) | 714,000 | 141,000 | 5.1× |
| `800/1600`\* | 564 (best known) | 3,200,000 | 109,000 | 29.9× |
| `800/4667`\* | 3,044 (best known) | — | 1,100,000 | — |
| `800/19176 v1` | 11,624 (best known) | 177,000 | 26,000 | 6.9× |
| `800/19176 v3`\* | 1,998 (best known) | 253,000 | 33,000 | 7.7× |
| `2000/19990`\* | 13,306 (best known) | 30,000 | 7,000 | 4.3× |

</div>

*\* marks a held-out instance. A dash indicates zero hits in the tested SA runs. Sweep budgets are rounded. The ratios use the underlying estimates. Several large-instance SA or hybrid estimates use the longest run length tested (30,000 sweeps), so their estimated speedups depend on that search limit.*

Critical hybrid annealing also reached 12 of 12 references, up from 11 of 12 for the original hybrid, with a **4.5× geometric-mean speedup** across their 11 common hits. Critical exponential and semi-exponential weight annealing, both with a fixed noise floor, each reached 12 of 12, up from 2 and 3, respectively. The zero-temperature restart baseline reached 1 of 12, exponential smoothing reached 5, and power smoothing reached 3.

<figure style="margin: 1.5rem 0">
  <a href="/images/hnn-opt/fig2_criticality_pairs.png"><img src="/images/hnn-opt/fig2_criticality_pairs.png" alt="Sweep budgets and 95% bootstrap intervals for four pairs of original and criticality-guided annealing schedules" width="2228" height="1406" loading="lazy" style="width: 100%; height: auto" /></a>
  <figcaption>Figure 3. Original and criticality-guided schedules for stochastic SA, hybrid annealing, and the two weight-annealing schedules.</figcaption>
</figure>

### Annealing Window

We estimated the critical temperature $T_c$ from the peak in specific heat during a cooling scan. Across the 12 graphs, that peak was roughly 0.1–0.55 decades above the best tested fixed operating temperature. The critical schedules kept the effective temperature $T_{\mathrm{eff}} = T/g$, where $T$ is the stochastic temperature and $g$ is the weight gain, in the range from $T_c$ down to $T_c/10$. In the 1,000-sweep comparison, the original SA and hybrid schedules spent about 10% and 8% of their updates in that window, respectively.

<figure style="margin: 1.5rem 0">
  <a href="/images/hnn-opt/fig4_criticality.png"><img src="/images/hnn-opt/fig4_criticality.png" alt="Specific-heat scans, fixed-temperature optimization, criticality markers, and the fraction of updates each schedule spends in the critical window" width="2074" height="1428" loading="lazy" style="width: 100%; height: auto" /></a>
  <figcaption>Figure 4. The specific-heat peak tracked the temperature range where fixed-temperature runs found the best cuts.</figcaption>
</figure>

Holding the network at $0.32T_c$ reached 11 of 12 reference cuts. On `2000/19990`, the estimated sweep budget was about 666,000 sweeps at fixed temperature and 7,000 for critical SA. With zero noise, multiplying the weights by a positive gain leaves the sign of each neuron's local field unchanged. With a noise floor of $T_c/10$, increasing the gain from 0.1 to 1 takes the effective temperature through the critical window.

<figure style="margin: 1.5rem 0">
  <a href="/images/hnn-opt/fig5_trajectory.png"><img src="/images/hnn-opt/fig5_trajectory.png" alt="Effective temperature and best cut over 1,000 sweeps on the 800/19176 v1 graph" width="1586" height="1141" loading="lazy" style="width: 100%; height: auto" /></a>
  <figcaption>Figure 5. On <code>800/19176 v1</code>, the cut improves as the effective temperature enters the critical window.</figcaption>
</figure>

### Self-organized criticality

For comparison, the simulation also used avalanches from an Abelian sandpile to choose which spins to flip. Direct sandpile-driven search reached **4 of 12** reference cuts and used 8.9–92× the sweep budget of critical SA on its four hits. Using the avalanches as kicks followed by zero-temperature Hopfield relaxation reached **9 of 12**, while a control that flipped the same number of randomly chosen spins reached **7 of 12**. The avalanche kicks were particularly effective on `268/923`, at about 15,000 sweeps versus 435,000 for random kicks and 141,000 for critical SA. The sweep estimates for these methods exclude the cost of updating the sandpile.

<figure style="margin: 1.5rem 0">
  <a href="/images/hnn-opt/fig6_tuned_vs_soc.png"><img src="/images/hnn-opt/fig6_tuned_vs_soc.png" alt="Critical SA and three kick-based searches compared by sweep budget, alongside the sandpile avalanche-size distributions" width="2387" height="1011" loading="lazy" style="width: 100%; height: auto" /></a>
  <figcaption>Figure 6. Time to reach the reference cut and sandpile avalanche-size distributions for the self-organized criticality experiments.</figcaption>
</figure>

*For more details on original study, simulation code, and full results, check the GitHub repository at [github.com/AsishMandoi/mem-HNNs](https://github.com/AsishMandoi/mem-HNNs).*

*Source of Max-Cut data: [biqbin.eu](http://biqbin.eu/Home/Benchmarks)*

---
<!-- ## Future Scope
1. **Using negative diagonal weights in the Hopfield network**
2.  **Operating HNN near the critical point**
    * Critical point - the edge between order and disorder
    * Critical phenomena occurs at a lot of interesting places:
        * phase change
        * spins in lattices
        * brain
    * Critical dynamics are best demonstrated in a simplified system known as the Ising model.

3.  **Neural Networks: Identifying the Dual Nature of learning and solving**
 -->

> [!IMPORTANT]
> ### Appendix: Limits of using negative diagonal weights [^7]
> **Diagonal Weights:** A common misconception in the literature is that zero diagonals of the weight matrix ($W_{ii}=0$) are necessary for the stable states of the continuous model to coincide with those of the original discrete model. This belief has no doubt evolved due to Hopfield's original simplifying assumption that $W_{ii}=0$. In fact, there are no restrictive conditions on the diagonals of W for the continuous model to converge to a minimum of $E_{c}$. If $W_{ii}<0$ however, that minimum may lie in the interior of the hypercube, due to the convexity of the energy function. In this case, annealing techniques are usually employed to drive the solution trace towards the vertices.
> 
> Unlike the continuous model however, non-zero diagonal elements of the discrete Hopfield network do not necessarily allow Liapunov descent to local minima of $E_{d}$. This is because the change in energy $E_{d}$ due to a change in output level $v_{i}$ is:
> $$
> \Delta E_{d}=-(u_{i}\Delta v_{i})-\frac{1}{2}W_{ii}(\Delta v_{i})^{2}
> $$
> Since $u_{i}\ge0$ results in $\Delta v_{i}\ge0$, and $u_{i}<0$ results in $\Delta v_{i}\le0$ under the discrete model, the first term on the right-hand side of the above equation is always negative. The second term is positive however for $W_{ii}<0$. Consequently, $\Delta E_{d}$ is only negative provided
> $$
> ||\Delta v_{i}||\le2\frac{||u_{i}||}{||W_{ii}||}
> $$

[^1]: J. Schneider et al., "Search-space smoothing for combinatorial optimization problems", Physica A, 243, pp. 77-112, 1997.
[^2]: L. Andrew, "Ising formulations of many NP problems", Front. Phys., Vol. 2, 2014.
[^3]: M. R. Mahmoodi et al., "Versatile stochastic dot product circuits based on nonvolatile memories for high performance neurocomputing and neurooptimization", 2019.
[^4]: Z. Fahimi et al., "Combinatorial Optimization by Weight Annealing in Memristive Hopfield Networks", 2021.
[^5]: J. M. Beggs and D. Plenz, [Neuronal Avalanches in Neocortical Circuits](https://doi.org/10.1523/JNEUROSCI.23-35-11167.2003), *Journal of Neuroscience*, 23(35), pp. 11167–11177, 2003.
[^6]: L. J. Fosque et al., [Quasicriticality explains variability of human neural dynamics across life span](https://www.frontiersin.org/journals/computational-neuroscience/articles/10.3389/fncom.2022.1037550/full), *Frontiers in Computational Neuroscience*, 16, 2022.
[^7]: J. Y. Potvin and K. A. Smith, "Artificial Neural Networks for Combinatorial Optimization," in F. Glover, G.A. Kochenberger (eds) Handbook of Metaheuristics in International Series in Operations Research and Management Science, Kluwer Academic Publishers. International Series in Operations Research & Management Science, vol 57. Springer, Boston, MA., 2003, Ch. 15, pp. 429-455, Kluwer Academic Publishers, 2003.
