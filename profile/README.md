<!-- DOC-STATIC-CORPUS -->

# AwesomeOs & Sectium

> **A sovereign, container-native operating system & zero-bloat display stack — booting in `< 0.5 s` directly into a `20.7 KB` zero-libc `/dev/fb0` Sectium Multi-Shell Greeter, powered by `BlastTriplet` SemVer (`0.0.0-<inc>+<abi12>.<ast12>.<src12>`), `awesome-oci`, and an 18-scheme unified import specifier protocol.**

[![Portal](https://img.shields.io/badge/Portal-awesome--os.github.io-0EA5E9?style=for-the-badge)](https://awesome-os.github.io/)
[![Win-Omarchy](https://img.shields.io/badge/Windows_11-Win--Omarchy_523KB-38BDF8?style=for-the-badge)](https://github.com/awesome-os/win-omarchy/releases/latest)
[![Stealify Runtime & Lang](https://img.shields.io/badge/Runtime_%26_Lang-github.com%2Fstealify-7C3AED?style=for-the-badge)](https://github.com/stealify)
[![DockerImages Factory](https://img.shields.io/badge/OCI_Containers-github.com%2Fdockerimages-0D9488?style=for-the-badge)](https://github.com/dockerimages)
[![Demos](https://img.shields.io/badge/Demos-awesome--os.github.io%2Fdemos-2EA043?style=for-the-badge)](https://awesome-os.github.io/demos/)

---

## 3-Organization Sovereign Architecture

AwesomeOs cleanly separates OS releases, universal runtime/language, and legacy Docker/OCI containers across three sister organizations:

| Organization | Role | Flagship Repositories |
| :--- | :--- | :--- |
| [**`github.com/awesome-os`**](https://github.com/awesome-os) | **Sovereign Container-Native OS & Releases** — Declarative OS release manifests, `Sectium` display, `awesome-oci` CAS (`cas-00..ff`), `win-omarchy`, diskless `cas-netboot`, `github-runner`, `github-hooks`, and standalone AI hubs. | [`awesome-os`](https://github.com/awesome-os/awesome-os) · [`awesome-oci`](https://github.com/awesome-os/awesome-oci) · [`win-omarchy`](https://github.com/awesome-os/win-omarchy) · [`cas-netboot`](https://github.com/awesome-os/cas-netboot) · [`rolling-base`](https://github.com/awesome-os/rolling-base) · [`github-runner`](https://github.com/awesome-os/github-runner) · [`github-hooks`](https://github.com/awesome-os/github-hooks) |
| [**`github.com/stealify`**](https://github.com/stealify) | **Universal Runtime, Language & Build Engine** — `B8G_ARENA_V1` / VirtIO MMIO v2 ABI, `lo` loader, 18-scheme unified import specifier protocol, C11 tagged templates (`c-template`), `BlastTriplet` SemVer, and split-sidecar `b8g-build`. | [**`stealify/stealify`**](https://github.com/stealify/stealify) *(Runtime)* · [**`stealify/lang`**](https://github.com/stealify/lang) *(Language & Frontend)* · [**`stealify/b8g`**](https://github.com/stealify/b8g) *(Split-Sidecar Build & ABI Engine)* |
| [**`github.com/dockerimages`**](https://github.com/dockerimages) | **Legacy Docker / OCI Container Factory** — Keeps `awesome-os/*` and `stealify/*` 100% Dockerfile-free while providing drop-in `ghcr.io/dockerimages/*` build & runner containers for GitHub Actions, Docker, Podman, and AwesomeOs microVMs. | [**`dockerimages/awesome-os`**](https://github.com/dockerimages/awesome-os) *(CI & Build Containers)* · [**`dockerimages/stealify`**](https://github.com/dockerimages/stealify) *(Stealify Runtime + Lang Container)* |

---

## Core `awesome-os` Repositories

### OS, Boot, Runtime & Distribution
| Repository | Scope |
| :--- | :--- |
| [**`awesome-os/awesome-os`**](https://github.com/awesome-os/awesome-os) | Declarative AwesomeOs release build hub, kernel configs (`os/kernel/`), Limine/iPXE/UEFI boot profiles, and compatibility projectors (`os/projectors/dpkg/`). |
| [**`awesome-os/win-omarchy`**](https://github.com/awesome-os/win-omarchy) | 1-click Windows 11 Edition (`523 KB` native bundle, `lo-win64.exe --bus` VirtIO MMIO v2 + native Win32 Sectium display). |
| [**`awesome-os/cas-netboot`**](https://github.com/awesome-os/cas-netboot) | Diskless RAM netboot (`0.587 s` pull & SHA-256 verify directly from `awesome-os/awesome-oci`). |
| [**`awesome-os/rolling-base`**](https://github.com/awesome-os/rolling-base) | Pure `BlastTriplet` rolling base + 10-registry Top-10 index projectors (`0.0.0-<inc>+<triplet>` for `npm`, `cargo`, `pypi`, `go`, `apt`, `pacman`, `vcpkg`, `winget`, `composer`, `gem`). |
| [**`awesome-os/awesome-oci`**](https://github.com/awesome-os/awesome-oci) | Planetary `cas-00..ff` content-addressed OCI 1.1 registry backing all 18 import specifier schemes. |

### CI, Security, AI & Ecosystem Hubs
| Repository | Scope |
| :--- | :--- |
| [**`awesome-os/github-hooks`**](https://github.com/awesome-os/github-hooks) | Org-wide GitHub push whitelist & local-forge `post-receive` mirror (`GIT_LFS_SKIP_PUSH=1` — text pointers only on GitHub, binary assets in sovereign LFS). |
| [**`awesome-os/github-runner`**](https://github.com/awesome-os/github-runner) | Zero-checkout, stream-linked GitHub Actions runner wired to `github-hooks` and `ghcr.io/dockerimages/*`. |
| [**`awesome-os/ai-colibri`**](https://github.com/awesome-os/ai-colibri) · [**`ai-llama-cpp`**](https://github.com/awesome-os/ai-llama-cpp) · [**`ai-vllm`**](https://github.com/awesome-os/ai-vllm) | Standalone sovereign AI add-on repos (model weights stored exclusively in LFS/OCI). |
| [**`awesome-os/chromium-baseline`**](https://github.com/awesome-os/chromium-baseline) | Unified shared `libv8_monolith` (`dup_v8 = 0 B`), Blink, Skia, Dawn, and `Sectium Browser`. |
| [**`awesome-os/devtools`**](https://github.com/awesome-os/devtools) · [**`demos`**](https://github.com/awesome-os/demos) · [**`installer`**](https://github.com/awesome-os/installer) · [**`deployment`**](https://github.com/awesome-os/deployment) | Cross-tab Sectium DevTools, interactive Web Component demos, Web OOBE installer, and edge deployment manifests. |

---

## Live Portals (`https://awesome-os.github.io/*`)

- **Root Portal:** [https://awesome-os.github.io/](https://awesome-os.github.io/)
- **Interactive Architecture Demos:** [https://awesome-os.github.io/demos/](https://awesome-os.github.io/demos/)
- **Web OOBE Installer:** [https://awesome-os.github.io/installer/](https://awesome-os.github.io/installer/)
- **B8G Runtime Portal:** [https://awesome-os.github.io/b8g.app/](https://awesome-os.github.io/b8g.app/)
