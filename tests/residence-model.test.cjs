const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const ts = require("typescript");

// Transpile the production geometry so these tests exercise the actual model.
require.extensions[".ts"] = (module, filename) => {
  const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  });
  module._compile(outputText, filename);
};
const THREE = require("three");
const { createResidenceModel, disposeResidenceModel } = require("../src/components/building-viewer/createResidenceModel.ts");

test("the seven 16-floor blocks and their geometry fit inside the presentation site", () => {
  const model = createResidenceModel();
  const blocks = model.children.filter((child) => child.name.startsWith("block-"));
  assert.equal(blocks.length, 7);
  assert.ok(blocks.every((block) => block.userData.floors === 16));
  const bounds = new THREE.Box3().setFromObject(model);
  assert.ok(bounds.min.x >= -78.01 && bounds.max.x <= 78.01);
  assert.ok(bounds.min.z >= -55.51 && bounds.max.z <= 55.51);
  assert.ok(bounds.max.y > 48 && bounds.max.y < 55);
  assert.ok(model.children.filter((child) => child.isMesh).length <= 32, "Facade details must remain batched");
  model.traverse((child) => {
    if (!child.isInstancedMesh) return;
    for (let index = 0; index < child.count; index++) {
      const matrix = new THREE.Matrix4();
      child.getMatrixAt(index, matrix);
      assert.ok(matrix.elements.every(Number.isFinite), child.name);
    }
  });
  disposeResidenceModel(model);
});

test("unmounting releases every shared geometry and material once", () => {
  const model = createResidenceModel();
  const resources = new Set();
  model.traverse((child) => {
    if (child.isMesh) {
      resources.add(child.geometry);
      resources.add(child.material);
    }
  });
  const disposed = new Map();
  resources.forEach((resource) => resource.addEventListener("dispose", () => disposed.set(resource, (disposed.get(resource) || 0) + 1)));
  disposeResidenceModel(model);
  assert.equal(disposed.size, resources.size);
  assert.ok([...disposed.values()].every((count) => count === 1));
});
