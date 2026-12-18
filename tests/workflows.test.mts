import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = dirname(dirname(fileURLToPath(import.meta.url)));
const workflowsDir = join(rootDir, ".github", "workflows");

const EXPECTED_WORKFLOWS = [
  "capability-ci.yml",
  "capability-triplet-release.yml",
  "capability-upstream-sync.yml",
] as const;

describe("Awesome-OS Org-Wide Reusable Capability Workflows", () => {
  for (const file of EXPECTED_WORKFLOWS) {
    it(`exists and defines workflow_call: ${file}`, () => {
      const fullPath = join(workflowsDir, file);
      assert.ok(existsSync(fullPath), `Missing workflow file: ${file}`);
      const content = readFileSync(fullPath, "utf8");
      assert.match(content, /\bworkflow_call\s*:/, `${file} must declare on: workflow_call`);
      assert.match(content, /awesome-os\/buildchain/, `${file} must checkout awesome-os/buildchain`);
      assert.match(content, /path:\s*\.buildchain/, `${file} must checkout buildchain into .buildchain`);
      assert.match(content, /node-version:\s*["']?24["']?/, `${file} must setup Node.js 24`);
    });
  }

  it("capability-ci.yml supports multi-arch legacy, -O3 performance, and embedded tiers", () => {
    const content = readFileSync(join(workflowsDir, "capability-ci.yml"), "utf8");
    assert.match(content, /\brun_native_build\s*:/);
    assert.match(content, /\barch_matrix\s*:/);
    for (const arch of ["x86_64", "x86_64_v3", "x86_64_v4", "znver4", "aarch64", "riscv64", "wasm32-wasi"]) {
      assert.ok(content.includes(arch), `capability-ci.yml must include arch: ${arch}`);
    }
    assert.ok(content.includes("-O3"), "capability-ci.yml must configure -O3 optimization tier");
    assert.ok(content.includes("npm run build:prebuilt"), "capability-ci.yml must run npm run build:prebuilt");
    assert.ok(content.includes("npm test"), "capability-ci.yml must run npm test");
  });

  it("capability-triplet-release.yml packs SemVer-Triplet, commits with [skip ci], and publishes release", () => {
    const content = readFileSync(join(workflowsDir, "capability-triplet-release.yml"), "utf8");
    assert.match(content, /\brepo_slug\s*:/);
    assert.match(content, /\bextra_assets\s*:/);
    assert.ok(content.includes("build-prebuilt.mts --pack"), "must invoke build-prebuilt.mts --pack");
    assert.ok(content.includes("SemVer-Triplet"), "must reference SemVer-Triplet");
    assert.ok(content.includes("0.0.0-t<abi8>.<sig8>.<impl8>.0"), "must reference SemVer-Triplet format");
    assert.ok(content.includes("[skip ci]"), "must auto-commit with [skip ci]");
    assert.match(content, /\bid-token:\s*write\b/, "must grant id-token: write for OIDC provenance");
    assert.match(content, /\battestations:\s*write\b/, "must grant attestations: write for SLSA provenance");
    assert.ok(content.includes("attest-build-provenance"), "must attest SLSA Build Provenance");
    assert.ok(content.includes("gh release create"), "must publish GitHub Release");
  });

  it("capability-upstream-sync.yml supports scheduled/manual upstream capability update checks", () => {
    const content = readFileSync(join(workflowsDir, "capability-upstream-sync.yml"), "utf8");
    assert.ok(content.includes("SemVer-Triplet"), "must reference SemVer-Triplet");
    assert.ok(content.includes("npm run build:prebuilt"), "must rebuild prebuilt capability artifacts");
    assert.ok(content.includes("npm test"), "must verify capability tests");
  });
});

describe("Org Profile & Apache 2.0 License", () => {
  it("profile/README.md documents Native Capabilities, SemVer-Triplet, OCI-CAS, and multi-arch tiers without forbidden terminology", () => {
    const content = readFileSync(join(rootDir, "profile", "README.md"), "utf8");
    assert.ok(content.includes("Native Capabilities"), "profile must explain Native Capabilities");
    assert.ok(content.includes("0.0.0-t<abi8>.<sig8>.<impl8>.0"), "profile must document SemVer-Triplet format");
    assert.ok(content.includes("OCI-CAS"), "profile must explain OCI-CAS");
    assert.ok(content.includes("-O3"), "profile must explain -O3 tier");
    assert.ok(content.includes("x86_64_v3") && content.includes("znver4") && content.includes("wasm32-wasi"));
    assert.doesNotMatch(content, /\bpackages\b/i, 'profile/README.md must NEVER use the word "packages"');
  });

  it("LICENSE is Apache 2.0 for 2027 AwesomeOs contributors", () => {
    const content = readFileSync(join(rootDir, "LICENSE"), "utf8");
    assert.ok(content.includes("Apache License"));
    assert.ok(content.includes("Version 2.0, January 2004"));
    assert.ok(content.includes("Copyright 2027 AwesomeOs contributors"));
  });
});
