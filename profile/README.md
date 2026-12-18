<!-- DOC-STATIC-CORPUS -->

# Awesome-OS

> **Sovereign Native Capabilities & Zero-Bloat OS Stack — deterministic `SemVer-Triplet` (`0.0.0-t<abi8>.<sig8>.<impl8>.0`), content-addressed `OCI-CAS` layers, and multi-arch `-O3` + legacy + embedded execution tiers.**

[![Portal](https://img.shields.io/badge/Portal-awesome--os.github.io-0EA5E9?style=for-the-badge)](https://awesome-os.github.io/)
[![Buildchain](https://img.shields.io/badge/Buildchain-awesome--os%2Fbuildchain-2563EB?style=for-the-badge)](https://github.com/awesome-os/buildchain)
[![OCI-CAS](https://img.shields.io/badge/OCI--CAS-awesome--os%2Fawesome--oci-0D9488?style=for-the-badge)](https://github.com/awesome-os/awesome-oci)
[![Stealify Runtime & Lang](https://img.shields.io/badge/Runtime_%26_Lang-github.com%2Fstealify-7C3AED?style=for-the-badge)](https://github.com/stealify)

---

## Native Capabilities Architecture

Awesome-OS distributes every OS component — kernels, bootloaders, buildchains, display stacks, and system runtimes — as **Native Capabilities**. Each capability is self-describing, cryptographically verifiable, and deterministically versioned with zero mutable registry drift.

### SemVer-Triplet (`0.0.0-t<abi8>.<sig8>.<impl8>.0`)

Every Native Capability release is identified by a deterministic **SemVer-Triplet**:

```text
0.0.0-t<abi8>.<sig8>.<impl8>.0
```

| Segment | Meaning |
| :--- | :--- |
| `<abi8>` | 8-hex-character hash of the binary / ABI contract surface. |
| `<sig8>` | 8-hex-character hash of the exported capability interface & type signature. |
| `<impl8>` | 8-hex-character hash of the implementation & prebuilt artifact payload. |

Because the version string is derived directly from content hashes, capability manifests (`manifest.json`, `prebuilt/manifest`) stay automatically synchronized across CI and release pipelines.

### OCI-CAS Distribution (`awesome-oci`)

Prebuilt Native Capability artifacts are packed into **OCI-CAS** (Content-Addressed Storage) OCI 1.1 manifests and layers (`dist/oci-image-manifest.json`, `dist/*.oci.json`, `dist/SHA256SUMS.txt`). Any host, microVM, or diskless netboot node can stream, deduplicate, and SHA-256 verify exact capability layers directly from GitHub Releases or `awesome-os/awesome-oci`.

### Multi-Arch Optimization Tiers (`-O3` + Legacy + Embedded)

All Native Capabilities target three explicit architecture tiers via `awesome-os/buildchain` and org-wide CI workflows:

| Tier | Targets | Compiler Profile | Purpose |
| :--- | :--- | :--- | :--- |
| **Legacy** | `x86_64` | `-O2 -march=x86-64` | Maximum baseline compatibility across older x86-64 hardware & VMs. |
| **Performance (`-O3`)** | `x86_64_v3`, `x86_64_v4`, `znver4` | `-O3 -march=<target>` | AVX2 / AVX-512 / Zen 4 vectorized native throughput for modern workstations & servers. |
| **Embedded** | `aarch64`, `riscv64`, `wasm32-wasi` | `-O3` / `-Os` cross-targets | Edge SBCs, ARM64 servers, RISC-V boards, and sandboxed WASI runtimes. |

---

## Org-Wide Reusable Workflows (`awesome-os/.github`)

Every capability repository can consume the shared GitHub Actions backbone directly:

- **`awesome-os/.github/.github/workflows/capability-ci.yml`** — Cross-platform Node 24 capability verification and optional multi-arch native build matrix (`legacy`, `-O3`, and `embedded` tiers).
- **`awesome-os/.github/.github/workflows/capability-triplet-release.yml`** — Packs OCI-CAS layers via `build-prebuilt.mts --pack`, auto-commits SemVer-Triplet manifest sync with `[skip ci]`, and publishes a verified GitHub Release.
- **`awesome-os/.github/.github/workflows/capability-upstream-sync.yml`** — Scheduled or manual upstream capability update checks, rebuilds, and verification.

---

## Core `awesome-os` Repositories

| Repository | Scope |
| :--- | :--- |
| [**`awesome-os/.github`**](https://github.com/awesome-os/.github) | Org-wide reusable capability CI, SemVer-Triplet release, and upstream sync workflows. |
| [**`awesome-os/buildchain`**](https://github.com/awesome-os/buildchain) | Native capability toolchain, Clang cross-compiler driver, SemVer-Triplet calculator, and OCI-CAS packer. |
| [**`awesome-os/kernel-linux`**](https://github.com/awesome-os/kernel-linux) | Verified Linux EFISTUB kernel capability & OCI-CAS distribution. |
| [**`awesome-os/ttfx-bootloader`**](https://github.com/awesome-os/ttfx-bootloader) | Zero-bloat UEFI / bootloader capability. |
| [**`awesome-os/awesome-oci`**](https://github.com/awesome-os/awesome-oci) | Planetary `cas-00..ff` content-addressed OCI 1.1 capability store. |
| [**`awesome-os/cas-netboot`**](https://github.com/awesome-os/cas-netboot) | Diskless RAM netboot pulling & SHA-256 verifying capabilities directly from OCI-CAS. |

## Sister Organizations & Portals

- **Sister Organizations:** [`github.com/stealify`](https://github.com/stealify) *(Runtime, Language & `b8g` Build Engine)* · [`github.com/dockerimages`](https://github.com/dockerimages) *(Legacy OCI Build & Runner Containers)*
- **Live Portals:** [awesome-os.github.io](https://awesome-os.github.io/) · [Demos](https://awesome-os.github.io/demos/) · [Web OOBE Installer](https://awesome-os.github.io/installer/)
