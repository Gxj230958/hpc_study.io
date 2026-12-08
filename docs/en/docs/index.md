---
hide:
  - navigation
  - toc
---

<div class="handbook-home" markdown>

<div class="opening" markdown>
<div class="opening-copy" markdown>

# Know your machine. {#hpc-study}

Learn high-performance computing from the hardware up. Start with a ten-minute inventory of the CPU and memory available to your program.

[Start the first experiment](hardware/hardware-intro.md#inventory){ .md-button .md-button--primary }
[Set up your environment](learning/setup.md){ .setup-link }

</div>
<div class="node-figure" role="img" aria-label="Compute node diagram showing system memory connected to the CPU and an optional GPU on the PCIe bus.">
<div class="node-board" aria-hidden="true">
<div class="memory-bank"><i></i><i></i><i></i><i></i></div><span class="memory-label">System memory</span>
<div class="memory-bus"></div><div class="chip"><b>CPU</b></div><div class="pci-bus"></div>
<div class="accelerator"><b>GPU</b><small>optional</small></div><div class="pci-label">PCIe</div>
</div>
<div class="diagram-caption">Inside a compute node</div>
</div>
</div>

<div class="route-header" markdown>

## Course sequence

[View prerequisites](learning/path.md)

</div>
<ol class="module-list" markdown>
<li markdown>

[Machine fundamentals](hardware/hardware-intro.md)
<span>Inventory your machine and explain memory access costs.</span>

</li>
<li markdown>

[CPU parallelism](parallel-programming/parallel-programming-intro.md)
<span>Split work across threads and check the result.</span>

</li>
<li markdown>

[MPI and networking](parallel-programming/mpi.md)
<span>Exchange messages and measure how programs scale.</span>

</li>
<li markdown>

[CUDA programming](gpu/intro.md)
<span>Map a calculation onto GPU threads and check its bounds.</span>

</li>
<li markdown>

[Measurement and benchmarks](performance-analysis/intro.md)
<span>Design repeatable measurements and interpret timings.</span>

</li>
<li markdown>

[Scientific computing and ML](sci-mlsys/intro.md)
<span>Trace numerical error from sparse solvers to training.</span>

</li>
<li markdown>

[Distributed GPUs and clusters](clusters/platform-intro.md)
<span>Run collectives and verify distributed training.</span>

</li>
<li markdown>

[Datacenter GPU study](datacenter/intro.md)
<span>Compare architectures and build a porting plan.</span>

</li>
</ol>

## Working with the course

Start with basic programming and shell experience. Follow CPU-only exercises on a Linux machine, use a GPU for CUDA, and consult the [experiment inventory](learning/labs.md) for hardware requirements and fallback options. The datacenter module uses published specifications. [Validation records](learning/validation.md) document which configurations were tested.

[Download runnable examples](/hpc_study.io/downloads/hpc-study-examples.zip) · [Chinese archive](/hpc_study.io/archive/zh/) · [Attribution and licenses](reference/licenses.md)

</div>
